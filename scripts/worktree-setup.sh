#!/bin/sh
# Links shared files from the main checkout into a git worktree. Run by start.sh; safe to re-run.
set -e

# No-op outside a git checkout (e.g. Docker). Avoid --path-format: it needs git 2.31+.
here=$(git rev-parse --show-toplevel 2>/dev/null) || exit 0
cd "$here"
here=$(pwd -P)
common=$(cd "$(git rev-parse --git-common-dir 2>/dev/null)" 2>/dev/null && pwd -P) || exit 0
main=$(dirname "$common")

[ "$here" = "$main" ] && exit 0

# Gitignored config: share so edits stay in sync.
for f in .env .env.shared; do
  if [ -e "$main/$f" ] && [ ! -e "$here/$f" ]; then
    ln -s "$main/$f" "$here/$f"
    echo "linked $f"
  fi
done

# Reuse main's node_modules only while the lockfiles match and main's install is current
# (e.g. not stale after a pull). Otherwise drop the link, so an install here can't rewrite
# main's node_modules.
main_current() {
  [ -d "$main/node_modules" ] && [ "$main/node_modules/.yarn-state.yml" -nt "$main/yarn.lock" ]
}
if [ -L node_modules ] && { [ ! -e node_modules ] || ! cmp -s yarn.lock "$main/yarn.lock" || ! main_current; }; then
  rm node_modules
fi
if [ ! -e node_modules ]; then
  if cmp -s yarn.lock "$main/yarn.lock" && main_current; then
    ln -s "$main/node_modules" node_modules
    echo "linked node_modules"
  else
    echo "running yarn install"
    yarn install --immutable
  fi
fi
