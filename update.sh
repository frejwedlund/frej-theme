#!/bin/sh
# Run by a cPanel cron job: fetch the latest theme and deploy it, but only when something has changed.
{
  PATH="$PATH:/usr/bin:/bin:/usr/local/bin:/usr/local/cpanel/bin:/usr/local/cpanel/3rdparty/bin"
  REPO="$(cd "$(dirname "$0")" && pwd)" || exit 1
  cd "$REPO" || exit 1
  OLD="$(git rev-parse HEAD)"
  git pull -q --ff-only || exit 1
  NEW="$(git rev-parse HEAD)"
  [ "$OLD" = "$NEW" ] && exit 0
  uapi VersionControlDeployment create repository_root="$REPO"
  exit $?
}
