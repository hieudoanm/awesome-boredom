#!/usr/bin/env bash
#
# Install Awesome Boredom by downloading the source archive and building the
# desktop app locally.
#
#   curl -fsSL https://raw.githubusercontent.com/hieudoanm/awesome-boredom/master/scripts/install.sh | bash
#
# Env:
#   AWESOME_BOREDOM_REPO  repository URL (default: https://github.com/hieudoanm/awesome-boredom)
#   AWESOME_BOREDOM_REF   branch or tag to install (default: master)
#
# Requires curl, tar, pnpm, Node.js, and a Rust toolchain.

set -euo pipefail

REPO="${AWESOME_BOREDOM_REPO:-https://github.com/hieudoanm/awesome-boredom}"
REF="${AWESOME_BOREDOM_REF:-master}"

if [[ "${1:-}" == "-h" || "${1:-}" == "--help" ]]; then
  sed -n '2,12p' "$0"
  exit 0
fi

log() { printf '\033[1;34m==>\033[0m %s\n' "$*"; }
die() { printf '\033[1;31merror:\033[0m %s\n' "$*" >&2; exit 1; }

for tool in curl tar pnpm cargo; do
  command -v "$tool" >/dev/null 2>&1 || die "$tool not found"
done

TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

BASE="${REPO%.git}"
case "$BASE" in
  https://github.com/*) ;;
  *) die "unsupported repository URL: $REPO (expected https://github.com/...)" ;;
esac

ARCHIVE="$BASE/archive/refs/heads/$REF.tar.gz"
if ! curl -fsSL -o /dev/null "$ARCHIVE" 2>/dev/null; then
  ARCHIVE="$BASE/archive/refs/tags/$REF.tar.gz"
fi

log "Downloading $REPO @ $REF"
curl -fsSL "$ARCHIVE" -o "$TMP/source.tar.gz" || die "download failed: $ARCHIVE"
tar -xzf "$TMP/source.tar.gz" -C "$TMP"
SRC="$(find "$TMP" -mindepth 1 -maxdepth 1 -type d | head -1)"
[[ -n "$SRC" && -f "$SRC/scripts/install-local.sh" ]] || die "could not unpack source archive"

log "Building and installing Awesome Boredom"
bash "$SRC/scripts/install-local.sh" --desktop
