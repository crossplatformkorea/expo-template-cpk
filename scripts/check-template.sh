#!/usr/bin/env bash
# Creates an app from the packed template the way a user does, with npm, and
# checks it. The template's own CI installs from bun.lock, which users don't get.
#
#   bash scripts/check-template.sh
set -euo pipefail

root=$(cd "$(dirname "$0")/.." && pwd)
work=$(mktemp -d "${TMPDIR:-/tmp}/check-template.XXXXXX")
trap 'rm -rf "$work"' EXIT

fail() {
  echo "::error::$1"
  exit 1
}

# npm never packs .gitignore, so users get the copy named gitignore, which
# create-expo-app renames. Only the last part, which starts with "Only in this
# repository", is missing there.
diff -B <(sed '/^# Only in this repository/,$d' "$root/.gitignore") "$root/gitignore" ||
  fail "gitignore must match .gitignore, apart from its last part"

cd "$work"
npm pack "$root" --ignore-scripts --silent >/dev/null
npx --yes create-expo-app@latest check-app \
  --template "$work"/expo-template-cpk-*.tgz --yes --no-install

cd check-app
# create-expo-app only warns when the install fails, so install separately
npm install --no-audit --no-fund

for file in AGENTS.md CLAUDE.md GEMINI.md CONVENTION.md .env.sample \
  .github/copilot-instructions.md; do
  [ -f "$file" ] || fail "$file is missing from the created app"
done

# These are for working on the template, not for the created app
for path in .codex .claude/skills scripts tmp; do
  [ ! -e "$path" ] || fail "$path must not be in the created app"
done

[ -d .git ] || git init --quiet
for path in .env .env.local .env.prod ios/Podfile android/build.gradle \
  .jest/cache node_modules/expo; do
  git check-ignore --quiet "$path" || fail "$path is not ignored in the created app"
done
for path in .env.sample .env.example; do
  ! git check-ignore --quiet "$path" || fail "$path is ignored in the created app"
done

name=$(npx expo config --json | node -p 'JSON.parse(fs.readFileSync(0, "utf8")).name')
[ "$name" = check-app ] || fail "The created app is named $name, not check-app"

npm run typecheck
npm run lint
npm test -- --silent
