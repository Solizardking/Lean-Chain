#!/usr/bin/env bash
# Only reviewed source goes in this disposable mount; do not pass credentials.
set -euo pipefail
root=$(cd "$(dirname "$0")/../.." && pwd)
: "${SMOL_REPLAY_IMAGE:?Set the reviewed Linux OCI image with Node 22 and Lean 4.36.0, pinned by digest}"
[[ "$SMOL_REPLAY_IMAGE" =~ @sha256:[0-9a-f]{64}$ ]] || { echo "image digest required" >&2; exit 1; }
[[ $# -eq 1 ]] || { echo "usage: $0 OUTPUT_DIRECTORY" >&2; exit 1; }
umask 077
scratch=$(mktemp -d)
trap 'rm -rf "$scratch"' EXIT
mkdir -p "$scratch/formal" "$scratch/src" "$scratch/pilots/receipt-v0"
cp "$root/formal/Ledger.lean" "$scratch/formal/"
cp "$root/src/learning.cjs" "$scratch/src/"
cp "$root/pilots/receipt-v0/replay.cjs" "$scratch/pilots/receipt-v0/"
# No --net: guest network stays off. No ports, host credentials or repo mount.
smolvm machine run --cpus 1 --mem 1024 --image "$SMOL_REPLAY_IMAGE" \
  --volume "$scratch:/work" -- node /work/pilots/receipt-v0/replay.cjs /work/out
mkdir -p "$1"
for file in replay-bundle.json policy-checkpoint.json commitment.bin Replay.lean; do
  [[ -f "$scratch/out/$file" && ! -L "$scratch/out/$file" ]] || exit 1
  cp "$scratch/out/$file" "$1/$file"
done
