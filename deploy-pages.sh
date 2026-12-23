#!/bin/sh
# Copies page texts from pages/ to the live site.
# A live page is replaced only if it is identical to a version that came from
# this repository. A page that was edited in the Grav admin is left alone.
# Usage: sh deploy-pages.sh /path/to/grav-admin
SITE="$1"
cd "$(dirname "$0")" || exit 1
[ -d "$SITE/user/pages" ] || { echo "No Grav pages folder in $SITE"; exit 1; }

find pages -type f -name '*.md' | while IFS= read -r f; do
  live="$SITE/user/$f"
  if [ ! -f "$live" ]; then
    echo "NOT ON SITE, skipped: $f"
    continue
  fi
  now=$(git hash-object --no-filters "$live")
  new=$(git hash-object --no-filters "$f")
  [ "$now" = "$new" ] && continue
  known=no
  for c in $(git log --format=%H -- "$f"); do
    [ "$(git rev-parse -q --verify "$c:$f")" = "$now" ] && { known=yes; break; }
  done
  if [ "$known" = yes ]; then
    cp "$f" "$live" && echo "UPDATED: $f"
  else
    echo "EDITED IN ADMIN, left alone: $f"
  fi
done
exit 0
