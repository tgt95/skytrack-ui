#!/usr/bin/env node
/** Commit the generated changelog and deploy Pages from the GitHub runner. */
import { execFileSync } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const git = (args, options = {}) =>
  execFileSync('git', args, { cwd: root, encoding: 'utf8', ...options }).trim()

const branch = git(['branch', '--show-current'])
if (branch !== 'main') throw new Error(`Deploy from main; current branch is ${branch || '(detached)'}`)

const changes = git(['status', '--porcelain'])
const nonChangelogChanges = changes
  .split('\n')
  .filter((line) => line && line !== 'CHANGELOG.md' && !line.endsWith(' CHANGELOG.md'))
if (nonChangelogChanges.length > 0) {
  throw new Error('Commit and push source changes before deploying Pages.')
}

if (changes) {
  execFileSync('git', ['add', 'CHANGELOG.md'], { cwd: root, stdio: 'inherit' })
  const stagedChangelog = git(['diff', '--cached', '--numstat', '--', 'CHANGELOG.md'])
  if (stagedChangelog) {
    execFileSync('git', ['commit', '-m', 'docs: update changelog for Pages deploy'], {
      cwd: root,
      stdio: 'inherit'
    })
    execFileSync('git', ['push', 'origin', 'main'], { cwd: root, stdio: 'inherit' })
  }
}

const remote = git(['remote', 'get-url', 'origin'])
const repository = remote.replace(/\.git$/, '').match(/github\.com[:/]([^/]+\/[^/]+)$/)?.[1]
if (!repository) throw new Error(`Cannot determine GitHub repository from origin: ${remote}`)

process.stdout.write(`\n[deploy:pages] trigger build and GitHub Pages deploy for ${repository}\n`)
execFileSync('gh', ['workflow', 'run', 'pages-deploy.yml', '--repo', repository, '--ref', 'main'], {
  cwd: root,
  stdio: 'inherit'
})
process.stdout.write('\n[deploy:pages] workflow dispatched\n')
