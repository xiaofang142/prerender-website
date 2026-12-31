#!/usr/bin/env bash
# 构建并以子路径基址发布官网到 GitHub Pages（gh-pages 分支）
# 用法: bash scripts/deploy-pages.sh [git-remote-url]
set -euo pipefail

REPO_NAME="prerender-website"
REMOTE="${1:-git@github.com:xiaofang142/prerender-website.git}"

cd "$(dirname "$0")/.."

BASE_PATH="/${REPO_NAME}/" \
VITE_SITE_URL="https://xiaofang142.github.io/${REPO_NAME}" \
npm run build:pages

TMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TMP_DIR"' EXIT

cp -R dist/. "$TMP_DIR/"
cd "$TMP_DIR"
git init -q
git checkout -q -b gh-pages
git add -A
git -c user.name="deploy" -c user.email="deploy@local" commit -q -m "deploy: $(date '+%Y-%m-%d %H:%M:%S')"
git push -f "$REMOTE" gh-pages
echo "Deployed to https://xiaofang142.github.io/${REPO_NAME}/"
