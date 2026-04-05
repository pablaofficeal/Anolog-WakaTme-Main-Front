import { createHash, randomBytes } from 'node:crypto'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { extname, isAbsolute, join } from 'node:path'
import postcss from 'postcss'
import selectorParser from 'postcss-selector-parser'

const STYLE_EXTENSIONS = new Set([
  '.css',
  '.scss',
  '.sass',
  '.less',
  '.styl'
])

const SCRIPT_EXTENSIONS = new Set([
  '.js',
  '.ts',
  '.mjs',
  '.cjs',
  '.jsx',
  '.tsx'
])

const SCAN_EXTENSIONS = new Set([
  ...STYLE_EXTENSIONS,
  ...SCRIPT_EXTENSIONS,
  '.vue'
])

const TEMPLATE_BLOCK_RE = /<template\b[^>]*>([\s\S]*?)<\/template>/gi
const STYLE_BLOCK_RE = /<style\b[^>]*>([\s\S]*?)<\/style>/gi
const SCRIPT_BLOCK_RE = /<script\b[^>]*>([\s\S]*?)<\/script>/gi

const STATIC_CLASS_ATTR_RE = /(?<![:@-])\bclass\s*=\s*(["'])([\s\S]*?)\1/g
const MARKUP_CLASS_ATTR_RE = /\bclass\s*=\s*(\\?["'])([A-Za-z0-9_:\-\/\[\]\s]+)\1/g
const CLASS_BINDING_RE = /\b(?:\:class|v-bind:class)\s*=\s*(["'])([\s\S]*?)\1/g
const STRING_LITERAL_RE = /(['"`])((?:\\.|(?!\1)[\s\S])*?)\1/g
const CLASS_PROP_RE = /\bclass\s*:\s*(["'])([A-Za-z0-9_:\-\/\[\]\s]+)\1/g
const QUOTED_CLASS_PROP_RE = /\b['"]class['"]\s*:\s*(["'])([A-Za-z0-9_:\-\/\[\]\s]+)\1/g
const CLASSNAME_PROP_RE = /\bclassName\s*:\s*(["'`])((?:\\.|(?!\1)[\s\S])*?)\1/g
const QUOTED_CLASSNAME_PROP_RE = /\b['"]className['"]\s*:\s*(["'`])((?:\\.|(?!\1)[\s\S])*?)\1/g
const CLASSLIST_CALL_RE = /classList\.(?:add|remove|toggle|contains)\(([\s\S]*?)\)/g
const CLASSNAME_ASSIGN_RE = /\bclassName\s*=\s*(['"`])((?:\\.|(?!\1)[\s\S])*?)\1/g
const DOT_CLASS_RE = /\.([A-Za-z_-][A-Za-z0-9_-]*)/g
const CLASS_TOKEN_RE = /[A-Za-z_-][A-Za-z0-9_-]*/g
const PRESERVED_CLASS_PATTERNS = [/^color-github-/]

type BundleChunkLike = {
  type: 'chunk'
  fileName: string
  code: string
}

type BundleAssetLike = {
  type: 'asset'
  fileName: string
  source: string | Uint8Array
}

type BundleEntryLike = BundleChunkLike | BundleAssetLike

const splitClassList = (value: string) => value.trim().split(/\s+/).filter(Boolean)
const shouldPreserveClassName = (className: string) =>
  PRESERVED_CLASS_PATTERNS.some((pattern) => pattern.test(className))

const generateDynamicSeed = () => {
  const timestamp = Date.now().toString(36)
  const random = randomBytes(8).toString('hex')
  return `${timestamp}-${random}`
}

const createClassNameHash = (className: string, seed: string): string => {
  const hash = createHash('sha256')
    .update(`${seed}:${className}`)
    .digest('hex')
  
  // Создаём обфусцированное имя из букв и цифр для лучшей запутанности
  const prefix = hash.slice(0, 1).replace(/\d/g, (d) => String.fromCharCode(97 + parseInt(d)))
  const middle = hash.slice(1, 6).replace(/\d/g, (d) => String.fromCharCode(97 + parseInt(d)))
  const suffix = hash.slice(6, 11)
  
  return `_${prefix}${middle}${suffix}`
}

const toTransformResult = (originalCode: string, transformedCode: string) => {
  if (originalCode === transformedCode) {
    return null
  }

  return {
    code: transformedCode,
    map: null
  }
}

const isCssAsset = (fileName: string) => fileName.toLowerCase().endsWith('.css')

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

const forEachBlockContent = (
  source: string,
  blockRegex: RegExp,
  onContent: (content: string) => void
) => {
  for (const match of source.matchAll(blockRegex)) {
    const content = match[1]
    if (content) {
      onContent(content)
    }
  }
}

const replaceBlockContent = (
  source: string,
  blockRegex: RegExp,
  rewrite: (content: string) => string
) =>
  source.replace(blockRegex, (fullMatch, content: string) => {
    const nextContent = rewrite(content)
    return fullMatch.replace(content, nextContent)
  })

const rewriteClassList = (classList: string, replacements: Map<string, string>) => {
  if (replacements.size === 0) {
    return classList
  }

  return splitClassList(classList)
    .map((className) => replacements.get(className) ?? className)
    .join(' ')
}

const rewriteClassTokens = (value: string, replacements: Map<string, string>) => {
  if (replacements.size === 0) {
    return value
  }

  return value.replace(CLASS_TOKEN_RE, (className) => replacements.get(className) ?? className)
}

const findStringEnd = (source: string, startIndex: number, quote: string) => {
  for (let index = startIndex + 1; index < source.length; index += 1) {
    if (source[index] === '\\') {
      index += 1
      continue
    }

    if (source[index] === quote) {
      return index
    }
  }

  return -1
}

const findTemplateLiteralEnd = (source: string, startIndex: number): number => {
  for (let index = startIndex + 1; index < source.length; index += 1) {
    const current = source[index]

    if (current === '\\') {
      index += 1
      continue
    }

    if (current === '`') {
      return index
    }

    if (current === '$' && source[index + 1] === '{') {
      const expressionEnd = findBraceExpressionEnd(source, index + 1)

      if (expressionEnd === -1) {
        return -1
      }

      index = expressionEnd
    }
  }

  return -1
}

function findBraceExpressionEnd(source: string, startIndex: number): number {
  let depth = 1

  for (let index = startIndex + 1; index < source.length; index += 1) {
    const current = source[index]

    if (current === "'" || current === '"') {
      const stringEnd = findStringEnd(source, index, current)

      if (stringEnd === -1) {
        return -1
      }

      index = stringEnd
      continue
    }

    if (current === '`') {
      const templateEnd = findTemplateLiteralEnd(source, index)

      if (templateEnd === -1) {
        return -1
      }

      index = templateEnd
      continue
    }

    if (current === '{') {
      depth += 1
      continue
    }

    if (current === '}') {
      depth -= 1

      if (depth === 0) {
        return index
      }
    }
  }

  return -1
}

const rewriteTemplateLiteral = (templateContent: string, replacements: Map<string, string>) => {
  let result = ''
  let segmentStart = 0

  for (let index = 0; index < templateContent.length; index += 1) {
    const current = templateContent[index]

    if (current === '\\') {
      index += 1
      continue
    }

    if (current === '$' && templateContent[index + 1] === '{') {
      const expressionEnd = findBraceExpressionEnd(templateContent, index + 1)

      if (expressionEnd === -1) {
        return templateContent
      }

      const literalSegment = templateContent.slice(segmentStart, index)
      const expression = templateContent.slice(index + 2, expressionEnd)

      result += rewriteClassTokens(literalSegment, replacements)
      result += '${'
      result += rewriteJsxClassNameExpression(expression, replacements)
      result += '}'

      index = expressionEnd
      segmentStart = expressionEnd + 1
    }
  }

  result += rewriteClassTokens(templateContent.slice(segmentStart), replacements)

  return result
}

const rewriteJsxClassNameExpression = (
  expression: string,
  replacements: Map<string, string>
) => {
  let result = ''

  for (let index = 0; index < expression.length; index += 1) {
    const current = expression[index]

    if (current === "'" || current === '"') {
      const stringEnd = findStringEnd(expression, index, current)

      if (stringEnd === -1) {
        return expression
      }

      const content = expression.slice(index + 1, stringEnd)

      result += current
      result += rewriteClassTokens(content, replacements)
      result += current

      index = stringEnd
      continue
    }

    if (current === '`') {
      const templateEnd = findTemplateLiteralEnd(expression, index)

      if (templateEnd === -1) {
        return expression
      }

      const content = expression.slice(index + 1, templateEnd)

      result += '`'
      result += rewriteTemplateLiteral(content, replacements)
      result += '`'

      index = templateEnd
      continue
    }

    result += current
  }

  return result
}

const rewriteJsxClassNameAttributes = (source: string, replacements: Map<string, string>) => {
  let result = ''
  let cursor = 0
  let searchIndex = 0

  while (searchIndex < source.length) {
    const attributeIndex = source.indexOf('className', searchIndex)

    if (attributeIndex === -1) {
      break
    }

    const previousChar = attributeIndex > 0 ? source[attributeIndex - 1] : ''
    const nextChar = source[attributeIndex + 'className'.length] ?? ''

    if (
      (previousChar && /[A-Za-z0-9_$]/.test(previousChar)) ||
      (nextChar && /[A-Za-z0-9_$]/.test(nextChar))
    ) {
      searchIndex = attributeIndex + 'className'.length
      continue
    }

    let valueStart = attributeIndex + 'className'.length

    while (valueStart < source.length && /\s/.test(source[valueStart] ?? '')) {
      valueStart += 1
    }

    if (source[valueStart] !== '=') {
      searchIndex = attributeIndex + 'className'.length
      continue
    }

    valueStart += 1

    while (valueStart < source.length && /\s/.test(source[valueStart] ?? '')) {
      valueStart += 1
    }

    const valueStarter = source[valueStart]

    if (!valueStarter) {
      break
    }

    result += source.slice(cursor, valueStart)

    if (valueStarter === "'" || valueStarter === '"') {
      const valueEnd = findStringEnd(source, valueStart, valueStarter)

      if (valueEnd === -1) {
        result += source.slice(valueStart)
        return result
      }

      const content = source.slice(valueStart + 1, valueEnd)

      result += valueStarter
      result += rewriteClassTokens(content, replacements)
      result += valueStarter

      cursor = valueEnd + 1
      searchIndex = cursor
      continue
    }

    if (valueStarter === '{') {
      const valueEnd = findBraceExpressionEnd(source, valueStart)

      if (valueEnd === -1) {
        result += source.slice(valueStart)
        return result
      }

      const expression = source.slice(valueStart + 1, valueEnd)

      result += '{'
      result += rewriteJsxClassNameExpression(expression, replacements)
      result += '}'

      cursor = valueEnd + 1
      searchIndex = cursor
      continue
    }

    result += valueStarter
    cursor = valueStart + 1
    searchIndex = cursor
  }

  result += source.slice(cursor)

  return result
}

const rewriteClassBindingExpression = (expression: string, replacements: Map<string, string>) =>
  expression.replace(STRING_LITERAL_RE, (fullMatch, quote: string, content: string) => {
    if (quote === '`' && content.includes('${')) {
      return fullMatch
    }

    const rewritten = rewriteClassList(content, replacements)
    return `${quote}${rewritten}${quote}`
  })

const rewriteMarkupClassAttributes = (source: string, replacements: Map<string, string>) =>
  source.replace(MARKUP_CLASS_ATTR_RE, (_fullMatch, quote: string, classList: string) => {
    const rewritten = rewriteClassList(classList, replacements)
    return `class=${quote}${rewritten}${quote}`
  })

const rewriteCompiledClassProperties = (source: string, replacements: Map<string, string>) =>
  source
    .replace(CLASS_PROP_RE, (_fullMatch, quote: string, classList: string) => {
      if (quote === '`' && classList.includes('${')) {
        return _fullMatch
      }

      const rewritten = rewriteClassList(classList, replacements)
      return `class:${quote}${rewritten}${quote}`
    })
    .replace(QUOTED_CLASS_PROP_RE, (_fullMatch, quote: string, classList: string) => {
      if (quote === '`' && classList.includes('${')) {
        return _fullMatch
      }

      const rewritten = rewriteClassList(classList, replacements)
      return `'class':${quote}${rewritten}${quote}`
    })
    .replace(CLASSNAME_PROP_RE, (_fullMatch, quote: string, classList: string) => {
      if (quote === '`') {
        const rewritten = rewriteTemplateLiteral(classList, replacements)
        return `className:${quote}${rewritten}${quote}`
      }

      const rewritten = rewriteClassTokens(classList, replacements)
      return `className:${quote}${rewritten}${quote}`
    })
    .replace(QUOTED_CLASSNAME_PROP_RE, (_fullMatch, quote: string, classList: string) => {
      if (quote === '`') {
        const rewritten = rewriteTemplateLiteral(classList, replacements)
        return `'className':${quote}${rewritten}${quote}`
      }

      const rewritten = rewriteClassTokens(classList, replacements)
      return `'className':${quote}${rewritten}${quote}`
    })

const rewriteSelectorLiterals = (source: string, replacements: Map<string, string>) =>
  source.replace(STRING_LITERAL_RE, (fullMatch, quote: string, content: string) => {
    if (quote === '`' && content.includes('${')) {
      return fullMatch
    }

    const withMarkupClasses = rewriteMarkupClassAttributes(content, replacements)
    const rewritten = withMarkupClasses.replace(DOT_CLASS_RE, (token, className: string) => {
      const nextClass = replacements.get(className)
      return nextClass ? `.${nextClass}` : token
    })

    if (rewritten === content) {
      return fullMatch
    }

    return `${quote}${rewritten}${quote}`
  })

const rewriteClassListCalls = (source: string, replacements: Map<string, string>) =>
  source
    .replace(CLASSLIST_CALL_RE, (fullMatch, args: string) => {
      const rewrittenArgs = args.replace(STRING_LITERAL_RE, (literal, quote: string, content: string) => {
        const rewritten = rewriteClassList(content, replacements)
        return `${quote}${rewritten}${quote}`
      })

      return fullMatch.replace(args, rewrittenArgs)
    })
    .replace(CLASSNAME_ASSIGN_RE, (_fullMatch, quote: string, value: string) => {
      const rewritten =
        quote === '`'
          ? rewriteTemplateLiteral(value, replacements)
          : rewriteClassTokens(value, replacements)
      return `className = ${quote}${rewritten}${quote}`
    })

const rewriteScriptLikeSource = (source: string, replacements: Map<string, string>) =>
  rewriteClassListCalls(
    rewriteCompiledClassProperties(
      rewriteSelectorLiterals(
        rewriteJsxClassNameAttributes(rewriteMarkupClassAttributes(source, replacements), replacements),
        replacements
      ),
      replacements
    ),
    replacements
  )

const rewriteBundleChunkSource = (source: string, replacements: Map<string, string>) =>
  rewriteCompiledClassProperties(rewriteMarkupClassAttributes(source, replacements), replacements)

const rewriteVueSfcSource = (source: string, replacements: Map<string, string>) => {
  let transformed = replaceBlockContent(source, TEMPLATE_BLOCK_RE, (templateBlock) => {
    const withStaticClasses = templateBlock.replace(
      STATIC_CLASS_ATTR_RE,
      (_fullMatch, quote: string, classList: string) =>
        `class=${quote}${rewriteClassList(classList, replacements)}${quote}`
    )

    return withStaticClasses.replace(
      CLASS_BINDING_RE,
      (_fullMatch, quote: string, expression: string) =>
        `:class=${quote}${rewriteClassBindingExpression(expression, replacements)}${quote}`
    )
  })

  transformed = replaceBlockContent(transformed, STYLE_BLOCK_RE, (styleBlock) =>
    rewriteCssSelectors(styleBlock, replacements)
  )

  transformed = replaceBlockContent(transformed, SCRIPT_BLOCK_RE, (scriptBlock) =>
    rewriteScriptLikeSource(scriptBlock, replacements)
  )

  return transformed
}

const withSelectorParser = (
  selector: string,
  onClass: (className: string, setClassName: (nextValue: string) => void) => void
) =>
  selectorParser((root) => {
    root.walkClasses((classNode) => {
      onClass(classNode.value, (nextValue) => {
        classNode.value = nextValue
      })
    })
  }).processSync(selector)

const collectClassesFromCss = (cssSource: string, classes: Set<string>) => {
  try {
    const root = postcss.parse(cssSource)
    root.walkRules((rule) => {
      for (const selector of rule.selectors ?? []) {
        withSelectorParser(selector, (className) => {
          classes.add(className)
        })
      }
    })
  } catch {
  }
}

const rewriteCssSelectors = (cssSource: string, replacements: Map<string, string>) => {
  if (replacements.size === 0) {
    return cssSource
  }

  try {
    const root = postcss.parse(cssSource)
    root.walkRules((rule) => {
      if (!rule.selectors?.length) {
        return
      }

      rule.selectors = rule.selectors.map((selector) =>
        withSelectorParser(selector, (className, setClassName) => {
          const nextClass = replacements.get(className)
          if (nextClass) {
            setClassName(nextClass)
          }
        })
      )
    })
    return root.toString()
  } catch {
    return cssSource
  }
}

const extractTemplateUsageClasses = (templateSource: string, classes: Set<string>) => {
  for (const match of templateSource.matchAll(STATIC_CLASS_ATTR_RE)) {
    const classList = match[2]
    if (!classList) {
      continue
    }

    for (const className of splitClassList(classList)) {
      classes.add(className)
    }
  }

  for (const match of templateSource.matchAll(CLASS_BINDING_RE)) {
    const expression = match[2]
    if (!expression) {
      continue
    }

    for (const stringLiteral of expression.matchAll(STRING_LITERAL_RE)) {
      const quote = stringLiteral[1]
      const content = stringLiteral[2]
      if (!quote || !content) {
        continue
      }

      if (quote === '`' && content.includes('${')) {
        continue
      }

      for (const className of splitClassList(content)) {
        classes.add(className)
      }
    }
  }
}

const extractScriptUsageClasses = (scriptSource: string, classes: Set<string>) => {
  for (const match of scriptSource.matchAll(STRING_LITERAL_RE)) {
    const content = match[2]
    if (!content) {
      continue
    }

    for (const classSelector of content.matchAll(DOT_CLASS_RE)) {
      const className = classSelector[1]
      if (className) {
        classes.add(className)
      }
    }
  }

  for (const match of scriptSource.matchAll(CLASSLIST_CALL_RE)) {
    const args = match[1]
    if (!args) {
      continue
    }

    for (const stringLiteral of args.matchAll(STRING_LITERAL_RE)) {
      const value = stringLiteral[2]
      if (!value) {
        continue
      }

      for (const className of splitClassList(value)) {
        classes.add(className)
      }
    }
  }

  for (const match of scriptSource.matchAll(CLASSNAME_ASSIGN_RE)) {
    const value = match[2]
    if (!value) {
      continue
    }

    for (const className of splitClassList(value)) {
      classes.add(className)
    }
  }
}

const collectClassesFromFile = (filePath: string, styleClasses: Set<string>, usageClasses: Set<string>) => {
  const extension = extname(filePath).toLowerCase()
  if (!SCAN_EXTENSIONS.has(extension)) {
    return
  }

  const source = readFileSync(filePath, 'utf8')

  if (extension === '.vue') {
    forEachBlockContent(source, TEMPLATE_BLOCK_RE, (templateBlock) => {
      extractTemplateUsageClasses(templateBlock, usageClasses)
    })

    forEachBlockContent(source, STYLE_BLOCK_RE, (styleBlock) => {
      collectClassesFromCss(styleBlock, styleClasses)
    })

    forEachBlockContent(source, SCRIPT_BLOCK_RE, (scriptBlock) => {
      extractScriptUsageClasses(scriptBlock, usageClasses)
    })

    return
  }

  if (STYLE_EXTENSIONS.has(extension)) {
    collectClassesFromCss(source, styleClasses)
    return
  }

  extractScriptUsageClasses(source, usageClasses)
}

const buildClassReplacementMap = (
  styleClasses: Set<string>,
  _usageClasses: Set<string>,
  seed: string
) => {
  const map = new Map<string, string>()
  
  // Генерируем динамический seed для каждого билда
  const dynamicSeed = `${seed}:${generateDynamicSeed()}`

  for (const className of styleClasses) {
    if (shouldPreserveClassName(className)) {
      continue
    }

    const obfuscated = createClassNameHash(className, dynamicSeed)
    map.set(className, obfuscated)
  }

  return map
}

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

export const createCssClassObfuscatorPlugin = (options: {
  seed: string
  sourceDir?: string
}) => {
  let rootDir = process.cwd()
  let sourceDir = options.sourceDir
  let resolvedSourceDir = resolveSourceDirectory(rootDir, sourceDir)
  let replacements = new Map<string, string>()

  const initialize = (warn: (message: string) => void) => {
    resolvedSourceDir = resolveSourceDirectory(rootDir, sourceDir)

    if (!existsSync(resolvedSourceDir)) {
      warn(`[css-class-obfuscator] Directory "${resolvedSourceDir}" does not exist, obfuscation skipped`)
      return
    }

    const styleClasses = new Set<string>()
    const usageClasses = new Set<string>()

    walkFiles(resolvedSourceDir, (filePath) => {
      collectClassesFromFile(filePath, styleClasses, usageClasses)
    })

    replacements = buildClassReplacementMap(styleClasses, usageClasses, options.seed)

    if (replacements.size === 0) {
      warn('[css-class-obfuscator] No class names were eligible for obfuscation')
    }
  }

  return {
    name: 'css-class-obfuscator',
    apply: 'build' as const,
    enforce: 'pre' as const,
    configResolved(config: { root: string }) {
      rootDir = config.root
    },
    buildStart(this: { warn: (message: string) => void }) {
      initialize((message) => this.warn(message))
    },
    transform(code: string, id: string) {
      if (replacements.size === 0) {
        return null
      }

      const cleanId = id.split('?')[0] ?? id
      if (!cleanId.startsWith(resolvedSourceDir) || cleanId.includes('/node_modules/')) {
        return null
      }

      const extension = extname(cleanId).toLowerCase()

      if (extension === '.vue') {
        if (id.includes('?')) {
          if (id.includes('macro=true')) {
            const transformed = rewriteVueSfcSource(code, replacements)
            return toTransformResult(code, transformed)
          }

          if (id.includes('type=style')) {
            const transformed = rewriteCssSelectors(code, replacements)
            return toTransformResult(code, transformed)
          }

          if (id.includes('type=template') || id.includes('type=script')) {
            const transformed = rewriteScriptLikeSource(code, replacements)
            return toTransformResult(code, transformed)
          }

          return null
        }

        const transformed = rewriteVueSfcSource(code, replacements)
        return toTransformResult(code, transformed)
      }

      if (STYLE_EXTENSIONS.has(extension)) {
        const transformed = rewriteCssSelectors(code, replacements)
        return toTransformResult(code, transformed)
      }

      if (SCRIPT_EXTENSIONS.has(extension)) {
        const transformed = rewriteScriptLikeSource(code, replacements)
        return toTransformResult(code, transformed)
      }

      return null
    },
    generateBundle(_outputOptions: unknown, bundle: Record<string, BundleEntryLike>) {
      if (replacements.size === 0) {
        return
      }

      for (const entry of Object.values(bundle)) {
        if (entry.type === 'chunk') {
          entry.code = rewriteBundleChunkSource(entry.code, replacements)
          continue
        }

        if (entry.type === 'asset' && isCssAsset(entry.fileName)) {
          if (typeof entry.source === 'string') {
            entry.source = rewriteCssSelectors(entry.source, replacements)
            continue
          }

          if (entry.source instanceof Uint8Array) {
            const current = Buffer.from(entry.source).toString('utf8')
            const next = rewriteCssSelectors(current, replacements)

            if (next !== current) {
              entry.source = Buffer.from(next)
            }
          }
        }
      }
    }
  }
}
