#!/usr/bin/env bash
# main'in güncel halini tick dalına gönderir, bu da room iş akışını başlatır.
set -euo pipefail

REPO="git@github.com:batuhan-demir/batuhan-demir.git"
WORK_DIR="/opt/profil-oda/repo.git"
export GIT_SSH_COMMAND="ssh -i /opt/profil-oda/key -o IdentitiesOnly=yes -o UserKnownHostsFile=/opt/profil-oda/known_hosts -o StrictHostKeyChecking=yes -o ConnectTimeout=20"

[ -d "$WORK_DIR" ] || git init -q --bare "$WORK_DIR"
cd "$WORK_DIR"

git fetch -q --depth=1 "$REPO" main
commit=$(git -c user.name="room-tick" -c user.email="room-tick@users.noreply.github.com" \
  commit-tree "FETCH_HEAD^{tree}" -m "Refresh the room")
git push -qf "$REPO" "$commit:refs/heads/tick"
git gc -q --prune=now
echo "tick sent: $commit"
