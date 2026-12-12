#!/usr/bin/env bash
# Only reviewed source goes in this disposable mount; do not pass credentials.
set -euo pipefail
root=$(cd "$(dirname "$0")/../.." && pwd)
if [[ -n "${SMOL_REPLAY_ARCHIVE:-}" ]]; then
  [[ -z "${SMOL_REPLAY_IMAGE:-}" && "$SMOL_REPLAY_ARCHIVE" = /* && -f "$SMOL_REPLAY_ARCHIVE" ]] ||
    { echo "use one image source and an absolute archive path" >&2; exit 1; }
  expected="${SMOL_REPLAY_ARCHIVE_SHA256:-}"
  [[ "$expected" =~ ^[0-9a-f]{64}$ ]] || { echo "archive SHA-256 required" >&2; exit 1; }
  actual=$(sha256sum < "$SMOL_REPLAY_ARCHIVE")
  [[ "${actual%% *}" == "$expected" ]] || { echo "archive SHA-256 mismatch" >&2; exit 1; }
  image="$SMOL_REPLAY_ARCHIVE"
else
  image="${SMOL_REPLAY_IMAGE:?Set a reviewed digest-pinned OCI image or a checked local archive}"
  [[ "$image" =~ @sha256:[0-9a-f]{64}$ ]] || { echo "image digest required" >&2; exit 1; }
fi
[[ $# -eq 1 ]] || { echo "usage: $0 OUTPUT_DIRECTORY" >&2; exit 1; }
umask 077
scratch=$(mktemp -d)
trap 'rm -rf "$scratch"' EXIT
mkdir -p "$scratch/formal" "$scratch/src" "$scratch/pilots/receipt-v0"
cp "$root/formal/Ledger.lean" "$scratch/formal/"
cp "$root/src/learning.cjs" "$scratch/src/"
cp "$root/pilots/receipt-v0/replay.cjs" "$scratch/pilots/receipt-v0/"
# No --net: guest network stays off. No ports, host credentials or repo mount.
smolvm machine run --cpus 1 --mem 1024 --image "$image" \
  --volume "$scratch:/work" -- node /work/pilots/receipt-v0/replay.cjs /work/out
mkdir -p "$1"
for file in replay-bundle.json policy-checkpoint.json commitment.bin Replay.lean; do
  [[ -f "$scratch/out/$file" && ! -L "$scratch/out/$file" ]] || exit 1
  cp "$scratch/out/$file" "$1/$file"
done
