#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p bin
CGO_ENABLED=0 GOTOOLCHAIN=local GOOS=linux GOARCH=amd64 \
  go build -trimpath -ldflags="-s -w" -o bin/invitation-server deploy/server.go
docker build --pull=false -t "${1:-engagement-invitation:local}" .
