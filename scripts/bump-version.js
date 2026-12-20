#!/usr/bin/env node
/**
 * Bumps the plugin version in all places at release time.
 *
 * Usage:
 *   node scripts/bump-version.js patch|minor|major
 *   node scripts/bump-version.js 2.7.0
 *   node scripts/bump-version.js 2.7.0 --dry-run
 */
import fs from 'fs'
import path from 'path'

const root = path.resolve(import.meta.dirname, '..')

const targets = [
  ['package.json', /("version"\s*:\s*")[^"]+(")/],
  ['connector-mobilizon.php', /^(\s*\*\s*Version:\s*)\S+()/m],
  ['includes/Constants.php', /(const PLUGIN_VERSION = ')[^']+(')/],
  ['readme.txt', /^(Stable tag:\s*)\S+()/m],
]

function nextVersion(current, arg) {
  if (/^\d+\.\d+\.\d+(-[\w.]+)?$/.test(arg)) {
    return arg
  }
  const [major, minor, patch] = current.split('-')[0].split('.').map(Number)
  const bumps = {
    major: `${major + 1}.0.0`,
    minor: `${major}.${minor + 1}.0`,
    patch: `${major}.${minor}.${patch + 1}`,
  }
  if (!bumps[arg]) {
    throw new Error(
      'Usage: bump-version.js <patch|minor|major|x.y.z> [--dry-run]',
    )
  }
  return bumps[arg]
}

try {
  const args = process.argv.slice(2)
  const dryRun = args.includes('--dry-run')
  const arg = args.find((a) => !a.startsWith('--'))

  const current = JSON.parse(
    fs.readFileSync(path.join(root, 'package.json'), 'utf8'),
  ).version
  const next = nextVersion(current, arg)

  // Compute all changes first, so nothing is written if one file fails.
  const changes = targets.map(([file, pattern]) => {
    const full = path.join(root, file)
    const original = fs.readFileSync(full, 'utf8')
    if (!pattern.test(original)) {
      throw new Error(`No version string found in ${file}.`)
    }
    return { file, full, updated: original.replace(pattern, `$1${next}$2`) }
  })

  for (const { file, full, updated } of changes) {
    if (!dryRun) {
      fs.writeFileSync(full, updated)
    }
    console.log(`${dryRun ? '[dry-run] ' : ''}${file}: ${current} -> ${next}`)
  }
} catch (err) {
  console.error(`Error: ${err.message}`)
  process.exit(1)
}
