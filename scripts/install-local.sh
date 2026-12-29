#!/usr/bin/env bash
#
# Build Awesome Boredom from this checkout and install it locally.
#
# Usage:
#   ./scripts/install-local.sh                 # desktop app (default)
#   ./scripts/install-local.sh --web           # landing static export only
#   ./scripts/install-local.sh --all           # desktop app + landing export
#   ./scripts/install-local.sh --no-launch     # install desktop without opening it
#
# Env: INSTALL_DIR (Linux AppImage/bin directory, default ~/.local/bin).

set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
APP_DIR="$ROOT/packages/apps/cross/tauri"
INSTALL_DIR="${INSTALL_DIR:-$HOME/.local/bin}"

log() { printf '\033[1;34m==>\033[0m %s\n' "$*"; }
die() { printf '\033[1;31merror:\033[0m %s\n' "$*" >&2; exit 1; }

usage() {
  cat <<'USAGE'
Usage: install-local.sh [--desktop|--web|--all] [--no-launch]

  --desktop    Build the Tauri desktop app and install it (default)
  --web        Build the landing static export only
  --all        Build/install the desktop app and build the landing export
  --no-launch  Do not open the desktop app after installing it on macOS
USAGE
  exit "${1:-0}"
}

want_desktop=true
want_web=false
launch=true
mode_seen=false

for arg in "$@"; do
  case "$arg" in
    --desktop)
      if ! $mode_seen; then want_desktop=false; want_web=false; mode_seen=true; fi
      want_desktop=true
      ;;
    --web)
      if ! $mode_seen; then want_desktop=false; want_web=false; mode_seen=true; fi
      want_web=true
      ;;
    --all)
      want_desktop=true
      want_web=true
      mode_seen=true
      ;;
    --no-launch) launch=false ;;
    -h|--help) usage 0 ;;
    *) die "Unknown flag: $arg" ;;
  esac
done

require_tool() {
  command -v "$1" >/dev/null 2>&1 || die "$1 not found"
}

install_dependencies() {
  require_tool pnpm
  log "Installing workspace dependencies"
  (cd "$ROOT" && pnpm install --frozen-lockfile)
}

build_web() {
  log "Building landing static export"
  (cd "$ROOT/packages/landing" && pnpm build)
  log "Landing export: $ROOT/packages/landing/out"
}

install_macos_app() {
  local bundle_dir="$APP_DIR/src-tauri/target/release/bundle/macos"
  local app
  app="$(find "$bundle_dir" -maxdepth 1 -name '*.app' -type d 2>/dev/null | head -1)"
  [[ -n "$app" && -d "$app" ]] || die "macOS app bundle not found in $bundle_dir"

  local applications="/Applications"
  if [[ ! -w "$applications" ]]; then
    applications="$HOME/Applications"
    mkdir -p "$applications"
  fi

  local dest="$applications/Awesome Boredom.app"
  log "Installing $dest"
  rm -rf "$dest"
  cp -R "$app" "$dest"
  xattr -dr com.apple.quarantine "$dest" 2>/dev/null || true

  if $launch; then
    open "$dest"
    log "Installed and launched Awesome Boredom"
  else
    log "Installed Awesome Boredom"
  fi
}

install_linux_app() {
  local bundle_dir="$APP_DIR/src-tauri/target/release/bundle/appimage"
  local image
  image="$(find "$bundle_dir" -maxdepth 1 -name '*.AppImage' -type f 2>/dev/null | head -1)"
  [[ -n "$image" && -f "$image" ]] || die "AppImage not found in $bundle_dir"

  mkdir -p "$INSTALL_DIR"
  install -m 0755 "$image" "$INSTALL_DIR/awesome-boredom"
  log "Installed $INSTALL_DIR/awesome-boredom"
  case ":$PATH:" in
    *":$INSTALL_DIR:"*) ;;
    *) log "note: $INSTALL_DIR is not on your PATH" ;;
  esac
}

install_desktop() {
  require_tool cargo

  log "Building Awesome Boredom desktop app (this can take several minutes)"
  (cd "$APP_DIR" && pnpm tauri build)

  case "$(uname -s)" in
    Darwin) install_macos_app ;;
    Linux) install_linux_app ;;
    *)
      die "Automatic install is supported on macOS and Linux; see $APP_DIR/src-tauri/target/release/bundle"
      ;;
  esac
}

install_dependencies

if $want_web; then
  build_web
fi

if $want_desktop; then
  install_desktop
fi
