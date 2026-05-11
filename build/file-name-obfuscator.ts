import { createHash, randomBytes } from 'node:crypto'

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

const generateDynamicSeed = () => {
  const timestamp = Date.now().toString(36)
  const random = randomBytes(8).toString('hex')
  return `${timestamp}-${random}`
}

const getFileExtension = (fileName: string): string => {
  const match = fileName.match(/\.([^./?]+)(?:\?.*)?$/)
  return match ? match[1].toLowerCase() : ''
}

const getFileDirectory = (extension: string): string => {
  const extMap: Record<string, string> = {
    // Scripts
    'js': 'js',
    'mjs': 'js',
    
    // Styles
    'css': 'css',
    
    // Media
    'png': 'media',
    'jpg': 'media',
    'jpeg': 'media',
    'gif': 'media',
    'webp': 'media',
    'svg': 'media',
    'ico': 'media',
    'webm': 'media',
    'mp4': 'media',
    'mov': 'media',
    
    // Fonts
    'woff': 'fonts',
    'woff2': 'fonts',
    'ttf': 'fonts',
    'otf': 'fonts',
    'eot': 'fonts',
    
    // Documents
    'pdf': 'documents',
    'doc': 'documents',
    'docx': 'documents',
    'txt': 'documents',
    'json': 'data',
    'xml': 'data',
  }
  
  return extMap[extension] || 'assets'
}

const createObfuscatedFileName = (fileName: string, seed: string): string => {
  // HTML файлы не трогаем - оставляем как есть в корне
  if (fileName.endsWith('.html') || fileName.includes('index.')) {
    return fileName
  }
  
  const ext = getFileExtension(fileName)
  const dir = getFileDirectory(ext)
  
  const hash = createHash('sha256')
    .update(`${seed}:${fileName}`)
    .digest('hex')
    .slice(0, 16)
  
  // Конвертируем хеш в буквенное имя для лучшей обфускации
  const obfuscatedName = hash
    .split('')
    .map((char, i) => {
      const charCode = parseInt(char, 16)
      if (i % 2 === 0) {
        // Чередуем буквы нижнего и верхнего регистра
        return String.fromCharCode(97 + (charCode % 26))
      } else {
        return String.fromCharCode(65 + (charCode % 26))
      }
    })
    .join('')
  
  const fullFileName = ext ? `${obfuscatedName}.${ext}` : obfuscatedName
  
  // Возвращаем путь с типом файла
  return `analogcode-monitor/static/${dir}/${fullFileName}`
}

export const createFileNameObfuscatorPlugin = (options: { seed: string }) => {
  let dynamicSeed = ''
  const fileNameMap = new Map<string, string>()

  return {
    name: 'file-name-obfuscator',
    apply: 'build' as const,
    enforce: 'post' as const,
    buildStart() {
      dynamicSeed = `${options.seed}:${generateDynamicSeed()}`
      console.log('[file-name-obfuscator] Seed:', dynamicSeed)
    },
    generateBundle(_outputOptions: unknown, bundle: Record<string, BundleEntryLike>) {
      const newBundle: Record<string, BundleEntryLike> = {}

      for (const [originalFileName, entry] of Object.entries(bundle)) {
        // HTML файлы не трогаем
        if (originalFileName.endsWith('.html')) {
          newBundle[originalFileName] = entry
          fileNameMap.set(originalFileName, originalFileName)
          continue
        }

        const obfuscatedFileName = createObfuscatedFileName(originalFileName, dynamicSeed)
        
        // Сохраняем маппинг для отладки
        fileNameMap.set(originalFileName, obfuscatedFileName)

        // Создаём новый entry с обфусцированным именем
        if (entry.type === 'chunk') {
          const chunk = entry as BundleChunkLike
          newBundle[obfuscatedFileName] = {
            type: 'chunk',
            fileName: obfuscatedFileName,
            code: chunk.code,
          }
        } else if (entry.type === 'asset') {
          const asset = entry as BundleAssetLike
          newBundle[obfuscatedFileName] = {
            type: 'asset',
            fileName: obfuscatedFileName,
            source: asset.source,
          }
        }
      }

      // Копируем новые entries в bundle
      for (const [fileName, entry] of Object.entries(newBundle)) {
        bundle[fileName] = entry as BundleEntryLike
      }

      // Логируем маппинг
      console.log('[file-name-obfuscator] File name mappings:')
      for (const [original, obfuscated] of fileNameMap) {
        console.log(`  ${original} → ${obfuscated}`)
      }
    },
  }
}