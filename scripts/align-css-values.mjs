import { readdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import postcss from 'postcss'

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const requestedPaths = process.argv.slice(2)

async function collectCssFiles(targetPath) {
  const absolutePath = path.resolve(targetPath)
  const entries = await readdir(absolutePath, { withFileTypes: true }).catch(async (error) => {
    if (error.code !== 'ENOTDIR') throw error
    return null
  })

  if (entries === null) {
    return absolutePath.endsWith('.css') ? [absolutePath] : []
  }

  const nested = await Promise.all(
    entries
      .filter((entry) => entry.isDirectory() || (entry.isFile() && entry.name.endsWith('.css')))
      .map((entry) => collectCssFiles(path.join(absolutePath, entry.name)))
  )

  return nested.flat()
}

function alignValues(css, filePath) {
  const root = postcss.parse(css, { from: filePath })

  root.walk((container) => {
    if (!Array.isArray(container.nodes)) return

    const declarations = container.nodes.filter((node) => node.type === 'decl')
    if (declarations.length < 2) return

    const longestProperty = Math.max(...declarations.map((declaration) => declaration.prop.length))

    for (const declaration of declarations) {
      declaration.raws.between = `:${' '.repeat(longestProperty - declaration.prop.length + 1)}`
    }
  })

  return root.toString()
}

const targets =
  requestedPaths.length > 0 ? requestedPaths.map((target) => path.resolve(target)) : [path.join(packageRoot, 'src')]
const files = (await Promise.all(targets.map(collectCssFiles))).flat().sort()

if (files.length === 0) {
  console.error('No CSS files found.')
  process.exitCode = 1
} else {
  for (const filePath of files) {
    const original = await readFile(filePath, 'utf8')
    const formatted = alignValues(original, filePath)
    if (formatted !== original) await writeFile(filePath, formatted)
    console.log(path.relative(process.cwd(), filePath))
  }
}
