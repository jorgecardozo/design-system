const fs = require('fs')
const { execSync } = require('child_process')

const commitMsgFile = process.argv[2]
const commitMessage = fs.readFileSync(commitMsgFile, 'utf8').trim()

const branchName = execSync('git rev-parse --abbrev-ref HEAD').toString().trim()

// Formato 1: PROJ-123-mensaje-en-kebab
const matchFormat1 = branchName.match(/^([A-Z]+)-(\d+)-([a-z0-9\-]+)$/)

// Formato 2: type/PROJ-123-mensaje-en-kebab
const matchFormat2 = branchName.match(
  /^(feat|fix|hotfix|chore|update|refactor)\/([A-Z]+)-(\d+)-([a-z0-9\-]+)$/
)

if (matchFormat1) {
  const [, project, id] = matchFormat1

  const regex = new RegExp(`^(feat|fix|hotfix): ${project}-${id} .+$`)

  if (!regex.test(commitMessage)) {
    console.error(`\x1b[31m❌ Commit message invalid.\x1b[0m

Expected format:

  <type>: ${project}-${id} <free message>
Where <type> is one of: feat, fix, hotfix

Your commit:
  ${commitMessage}
`)
    process.exit(1)
  }
} else if (matchFormat2) {
  const [, branchType, project, id] = matchFormat2

  const regex = new RegExp(`^${branchType}: ${project}-${id} .+$`)

  if (!regex.test(commitMessage)) {
    console.error(`\x1b[31m❌ Commit message invalid.\x1b[0m

Expected format:

  ${branchType}: ${project}-${id} <free message>

The commit type must match the branch prefix "${branchType}".

Your commit:
  ${commitMessage}
`)
    process.exit(1)
  }
} else {
  console.error(`\x1b[31m❌ Branch name is invalid. Cannot validate commit.\x1b[0m

Expected branch format:
  PROJ-123-description-in-kebab-case
  type/PROJ-123-description-in-kebab-case

Your branch:
  ${branchName}
`)
  process.exit(1)
}

console.log('\x1b[1;32m✓\x1b[0m Commit message is valid')
