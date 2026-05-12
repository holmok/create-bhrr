#!/usr/bin/env node
import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { exit, argv, stderr } from 'node:process'

const TEMPLATE = 'holmok/bhrr'

const args = argv.slice(2)
if (args.includes('-h') || args.includes('--help')) {
  process.stdout.write(`Usage: create-bhrr <target-dir> [--force]\n\nScaffolds a new Bun + Hono + React Router 7 SSR site\nfrom the ${TEMPLATE} GitHub template.\n`)
  exit(0)
}

const target = args.find((a) => !a.startsWith('-'))
if (!target) {
  stderr.write('error: target directory is required.\nrun: create-bhrr <target-dir>\n')
  exit(1)
}

const force = args.includes('--force') || args.includes('-f')
const targetPath = resolve(process.cwd(), target)
if (!force && existsSync(targetPath)) {
  stderr.write(`error: ${target} already exists. pass --force to overwrite.\n`)
  exit(1)
}

const child = spawn('bun', ['create', TEMPLATE, target, ...(force ? ['--force'] : [])], {
  stdio: 'inherit'
})
child.on('error', (err) => {
  if (err.code === 'ENOENT') {
    stderr.write('error: `bun` is not installed or not on PATH. install Bun: https://bun.com\n')
    exit(1)
  }
  stderr.write(`error: ${err.message}\n`)
  exit(1)
})
child.on('exit', (code) => exit(code ?? 0))
