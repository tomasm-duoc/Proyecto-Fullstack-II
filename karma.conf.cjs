const fs = require('fs')
const path = require('path')
const esbuild = require('esbuild')

function detectarNavegador() {
  if (process.env.CHROME_BIN && fs.existsSync(process.env.CHROME_BIN)) {
    return process.env.CHROME_BIN
  }

  const candidatos = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files\\BraveSoftware\\Brave-Browser\\Application\\brave.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  ]

  for (const ruta of candidatos) {
    if (fs.existsSync(ruta)) {
      return ruta
    }
  }

  const edgeCore = 'C:\\Program Files (x86)\\Microsoft\\EdgeCore'
  if (fs.existsSync(edgeCore)) {
    for (const version of fs.readdirSync(edgeCore)) {
      const exe = path.join(edgeCore, version, 'msedge.exe')
      if (fs.existsSync(exe)) {
        return exe
      }
    }
  }

  return null
}

const bin = detectarNavegador()
if (bin) {
  process.env.CHROME_BIN = bin
}

function esbuildPreprocessor() {
  return function (_content, file, done) {
    esbuild
      .build({
        entryPoints: [file.originalPath],
        bundle: true,
        write: false,
        format: 'iife',
        jsx: 'automatic',
        sourcemap: 'inline',
        define: {
          'process.env.NODE_ENV': '"test"',
          'import.meta.env': '{}',
        },
      })
      .then((result) => {
        done(null, result.outputFiles[0].text)
      })
      .catch((err) => {
        done(err)
      })
  }
}

module.exports = function (config) {
  config.set({
    basePath: '',
    frameworks: ['jasmine'],
    files: [
      {
        pattern: 'src/scripts/**/*.js',
        type: 'module',
        included: false,
        served: true,
        watched: true,
      },
      {
        pattern: 'tests/**/*.spec.js',
        type: 'module',
        included: true,
        served: true,
        watched: true,
      },
      {
        pattern: 'tests/**/*.spec.jsx',
        type: 'js',
        included: true,
        served: true,
        watched: true,
      },
    ],
    preprocessors: {
      'tests/**/*.spec.jsx': ['esbuild'],
    },
    plugins: [
      'karma-jasmine',
      'karma-chrome-launcher',
      {
        'preprocessor:esbuild': ['factory', esbuildPreprocessor],
      },
    ],
    reporters: ['progress'],
    browsers: ['ChromeHeadlessNoSandbox'],
    customLaunchers: {
      ChromeHeadlessNoSandbox: {
        base: 'ChromeHeadless',
        flags: ['--no-sandbox', '--disable-gpu'],
      },
    },
    singleRun: true,
    autoWatch: false,
  })
}
