#!/bin/bash
# Source this from start.sh. In a git worktree, picks a free port so several servers
# can run next to the main checkout (which keeps 4000), and gives each its own session cookie.
# The chosen offset is kept in tmp/dev-port-offset.

# No-op outside a git worktree. Avoid --path-format: it needs git 2.31+.
root=$(git rev-parse --show-toplevel 2>/dev/null) || return 0
git_dir=$(cd "$root" && cd "$(git rev-parse --git-dir 2>/dev/null)" 2>/dev/null && pwd -P) || return 0
common_dir=$(cd "$root" && cd "$(git rev-parse --git-common-dir 2>/dev/null)" 2>/dev/null && pwd -P) || return 0
[ "$git_dir" = "$common_dir" ] && return 0

# Cookies on localhost are shared across ports, so keep logins apart.
# A preset PORT is kept, but still gets its own cookie.
if [ -n "$PORT" ]; then
  export SESSION_COOKIE_KEY="${SESSION_COOKIE_KEY:-force.sess.$PORT}"
  return 0
fi

RANGE=100
BASE=4000
file="$root/tmp/dev-port-offset"

# Use lsof: a bind test misses localhost-only listeners.
command -v lsof >/dev/null || echo "lsof not found: can't check for busy ports" >&2
port_free() {
  ! lsof -nP -iTCP:"$1" -sTCP:LISTEN >/dev/null 2>&1
}

saved=$(cat "$file" 2>/dev/null || echo 0)
if [ "$saved" -gt 0 ] 2>/dev/null; then
  preferred=$saved
else
  preferred=$(( $(printf %s "$root" | cksum | cut -d' ' -f1) % RANGE + 1 ))
fi

offset=""
for i in $(seq 0 $((RANGE - 1))); do
  candidate=$(( (preferred - 1 + i) % RANGE + 1 ))
  if port_free $((BASE + candidate)); then
    offset=$candidate
    break
  fi
done

if [ -z "$offset" ]; then
  echo "No free dev port in $((BASE + 1))-$((BASE + RANGE))" >&2
  exit 1
fi

mkdir -p "$root/tmp"
echo "$offset" > "$file"
export PORT=$((BASE + offset))
export SESSION_COOKIE_KEY="${SESSION_COOKIE_KEY:-force.sess.$PORT}"
echo "Force: http://localhost:$PORT"
