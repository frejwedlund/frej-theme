#!/bin/sh
# Copies pages from pages/ to the live site.
# A live text is replaced only if it is identical to a version that came from
# this repository. A page that was edited in the Grav admin is left alone.
# A page or picture that is new here is added once; if it is later deleted on
# the site, it stays deleted.
# Usage: sh deploy-pages.sh /path/to/grav-admin
SITE="$1"
cd "$(dirname "$0")" || exit 1
[ -d "$SITE/user/pages" ] || { echo "No Grav pages folder in $SITE"; exit 1; }
SEEN="${FREJ_SEEN:-$HOME/.frej-theme-pages}"
touch "$SEEN" || exit 1

find pages -type f | sort | while IFS= read -r f; do
  live="$SITE/user/$f"
  if [ ! -f "$live" ]; then
    if grep -qxF "$f" "$SEEN"; then
      echo "DELETED ON SITE, left alone: $f"
    else
      mkdir -p "$(dirname "$live")" && cp "$f" "$live" && echo "$f" >> "$SEEN" && echo "ADDED: $f"
    fi
    continue
  fi
  grep -qxF "$f" "$SEEN" || echo "$f" >> "$SEEN"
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
