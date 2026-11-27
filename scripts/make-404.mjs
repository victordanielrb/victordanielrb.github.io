import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'

const outDir = process.argv[2] ?? 'dist'
copyFileSync(resolve(outDir, 'index.html'), resolve(outDir, '404.html'))
