import { tmpdir } from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import webpack from 'webpack'

import type { Stats, WebpackPluginInstance } from 'webpack'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const compiler = (plugin: WebpackPluginInstance): Promise<Stats> => {
  const webpackCompiler = webpack({
    context: __dirname,
    entry: './entry.js',
    mode: 'development',
    output: {
      path: tmpdir(),
    },
    plugins: [plugin],
  })

  if (!webpackCompiler) {
    throw new Error('Webpack compiler creation failed')
  }

  return new Promise((resolve, reject) => {
    webpackCompiler.run((error, stats) => {
      if (error || !stats) {
        return reject(error)
      }
      if (stats.hasErrors()) {
        return reject(stats.toJson().errors)
      }
      resolve(stats)
    })
  })
}

export {
  compiler,
}
