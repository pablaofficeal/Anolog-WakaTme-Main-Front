import { createHash, randomBytes } from 'node:crypto'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { extname, isAbsolute, join } from 'node:path'

const DECLARATION_RE = /(^|[{\s;])(--[A-Za-z0-9_-]+)\s*:/gm
const AT_PROPERTY_RE = /@property\s+(--[A-Za-z0-9_-]+)/gm

const SCAN_EXTENSIONS = new Set([
  '.css',
  '.scss',
  '.sass',
  '.less',
  '.styl',
  '.vue'
])

const TEXT_ASSET_EXTENSIONS = new Set([
  '.css',
  '.html'
])

type BundleChunkLike = {
  type: 'chunk'
  code: string
}

type BundleAssetLike = {
  type: 'asset'
  fileName: string
  source: string | Uint8Array
}

type BundleEntryLike = BundleChunkLike | BundleAssetLike

const escapeRegex = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

const generateDynamicSeed = () => {
  const timestamp = Date.now().toString(36)
  const random = randomBytes(8).toString('hex')
  return `${timestamp}-${random}`
}

const createVariableNameHash = (varName: string, seed: string): string => {
  const hash = createHash('sha256')
    .update(`${seed}:${varName}`)
    .digest('hex')
  
  // Создаём обфусцированное имя для переменных с хорошей запутанностью
  const part1 = hash.slice(0, 6).replace(/\d/g, (d) => String.fromCharCode(97 + parseInt(d)))
  const part2 = hash.slice(6, 12).replace(/\d/g, (d) => String.fromCharCode(97 + parseInt(d)))
  
  return `--_${part1}${part2}`
}

const walkFiles = (directory: string, onFile: (filePath: string) => void) => {
  for (const entry of readdirSync(directory)) {
    const fullPath = join(directory, entry)
    const stats = statSync(fullPath)

    if (stats.isDirectory()) {
      walkFiles(fullPath, onFile)
      continue
    }

    onFile(fullPath)
  }
}

const collectCssVariables = (sourceDir: string): string[] => {
  const variables = new Set<string>()

  walkFiles(sourceDir, (filePath) => {
    if (!SCAN_EXTENSIONS.has(extname(filePath).toLowerCase())) {
      return
    }

    const source = readFileSync(filePath, 'utf8')

    for (const match of source.matchAll(DECLARATION_RE)) {
      const variableName = match[2]
      if (variableName) {
        variables.add(variableName)
      }
    }

    for (const match of source.matchAll(AT_PROPERTY_RE)) {
      const variableName = match[1]
      if (variableName) {
        variables.add(variableName)
      }
    }
  })

  return [...variables]
}

const createCssVariableMap = (names: string[], seed: string): Map<string, string> => {
  const map = new Map<string, string>()
  
  // Генерируем динамический seed для каждого билда
  const dynamicSeed = `${seed}:${generateDynamicSeed()}`

  for (const name of names) {
    const obfuscated = createVariableNameHash(name, dynamicSeed)
    map.set(name, obfuscated)
  }

  return map
}

const shouldRewriteAsset = (fileName: string) =>
  TEXT_ASSET_EXTENSIONS.has(extname(fileName).toLowerCase())

const resolveSourceDirectory = (rootDir: string, configuredSourceDir?: string) => {
  if (configuredSourceDir) {
    return isAbsolute(configuredSourceDir)
      ? configuredSourceDir
      : join(rootDir, configuredSourceDir)
  }

  const nestedAppDir = join(rootDir, 'app')
  if (existsSync(nestedAppDir)) {
    return nestedAppDir
  }

  return rootDir
}

export const createCssVarObfuscatorPlugin = (options: {
  seed: string
  sourceDir?: string
}) => {
  let rootDir = process.cwd()
  let sourceDir = options.sourceDir
  let replacements = new Map<string, string>()
  let replacementRegex: RegExp | null = null

  const rewriteText = (text: string) => {
    if (!replacementRegex || replacements.size === 0 || !text.includes('--')) {
      return text
    }

    return text.replace(replacementRegex, (token) => replacements.get(token) ?? token)
  }

  const initializeReplacements = (warn: (message: string) => void) => {
    const targetDir = resolveSourceDirectory(rootDir, sourceDir)

    if (!existsSync(targetDir)) {
      warn(`[css-var-obfuscator] Directory "${targetDir}" does not exist, obfuscation skipped`)
      return
    }

    const variableNames = collectCssVariables(targetDir)

    if (variableNames.length === 0) {
      warn('[css-var-obfuscator] No CSS variables found, obfuscation skipped')
      return
    }

    replacements = createCssVariableMap(variableNames, options.seed)

    const pattern = [...replacements.keys()]
      .sort((a, b) => b.length - a.length)
      .map(escapeRegex)
      .join('|')

    replacementRegex = new RegExp(pattern, 'g')
  }

  return {
    name: 'css-var-obfuscator',
    apply: 'build' as const,
    enforce: 'post' as const,
    configResolved(config: { root: string }) {
      rootDir = config.root
    },
    buildStart(this: { warn: (message: string) => void }) {
      initializeReplacements((message) => this.warn(message))
    },
    generateBundle(_outputOptions: unknown, bundle: Record<string, BundleEntryLike>) {
      if (replacements.size === 0 || !replacementRegex) {
        return
      }

      for (const entry of Object.values(bundle)) {
        if (entry.type === 'chunk') {
          entry.code = rewriteText(entry.code)
          continue
        }

        if (!shouldRewriteAsset(entry.fileName)) {
          continue
        }

        if (typeof entry.source === 'string') {
          entry.source = rewriteText(entry.source)
          continue
        }

        if (entry.source instanceof Uint8Array) {
          const current = Buffer.from(entry.source).toString('utf8')
          const next = rewriteText(current)

          if (next !== current) {
            entry.source = Buffer.from(next)
          }
        }
      }
    }
  }
}