#!/usr/bin/env bash
# Puts `out/` on the gh-pages branch of $REMOTE. Used by the Deploy workflow.
#   publish-pages.sh live      replaces the live site, keeps /develop
#   publish-pages.sh develop   replaces /develop only
set -euo pipefail

target=$1
out="$PWD/out"
[ -f "$out/index.html" ] || { echo "No build found in out/" >&2; exit 1; }

# A retry covers the live and develop deploys publishing at the same moment.
for attempt in 1 2 3 4 5; do
  site=$(mktemp -d)
  if git ls-remote --exit-code --heads "$REMOTE" gh-pages >/dev/null; then
    git clone --quiet --depth 1 --branch gh-pages "$REMOTE" "$site"
  else
    git init --quiet --initial-branch gh-pages "$site"
    git -C "$site" remote add origin "$REMOTE"
  fi

  case $target in
    live)
      find "$site" -mindepth 1 -maxdepth 1 \
        ! -name .git ! -name develop ! -name CNAME -exec rm -rf {} +
      cp -R "$out/." "$site/"
      ;;
    develop)
      rm -rf "${site:?}/develop"
      mkdir "$site/develop"
      cp -R "$out/." "$site/develop/"
      ;;
    *) echo "Unknown target: $target" >&2; exit 1 ;;
  esac
  # Without this GitHub Pages skips the _next folder.
  touch "$site/.nojekyll"

  git -C "$site" add --all
  if git -C "$site" diff --cached --quiet; then
    echo "Nothing changed."
    exit 0
  fi
  git -C "$site" \
    -c user.name="$(git log -1 --format=%an)" \
    -c user.email="$(git log -1 --format=%ae)" \
    commit --quiet -m "Deploy $target ${GITHUB_SHA:-}"
  if git -C "$site" push --quiet origin gh-pages; then
    echo "Published $target."
    exit 0
  fi
  sleep "$attempt"
done
echo "Could not publish after 5 attempts." >&2
exit 1
