#!/bin/sh

branch_name=$(git symbolic-ref --short HEAD)

# Formato 1: PROJ-123-description-in-kebab-case
# Formato 2: type/PROJ-123-description-in-kebab-case
pattern1='^[A-Z]+-[0-9]+-[a-z0-9\-]+$'
pattern2='^(feat|fix|hotfix|chore|update|refactor)/[A-Z]+-[0-9]+-[a-z0-9\-]+$'

if echo "$branch_name" | grep -Eq "$pattern1"; then
  echo -e "\x1b[1;32m✓\x1b[0m Branch name is valid"
  exit 0
fi

if echo "$branch_name" | grep -Eq "$pattern2"; then
  echo -e "\x1b[1;32m✓\x1b[0m Branch name is valid"
  exit 0
fi

echo -e "\033[31m❌ Invalid branch name: '$branch_name'\033[0m"
echo -e "\033[32m✅ Format 1: PROJ-123-description-in-kebab-case (e.g. LUP-456-fix-login-error)\033[0m"
echo -e "\033[32m✅ Format 2: type/PROJ-123-description-in-kebab-case (e.g. feat/LUP-456-add-new-feature)\033[0m"
echo -e "\033[32m   Types: feat, fix, hotfix, chore, update, refactor\033[0m"
exit 1