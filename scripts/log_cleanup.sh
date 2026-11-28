#!/bin/bash
set -euo pipefail

BASE="$HOME/devops-automation"

find "$BASE/logs" -type f -name "*.log" \
  ! -name "cleanup.log" -mtime +7 -print -delete \
  >> "$BASE/logs/cleanup.log"

echo "$(date) - Log cleanup completed successfully" \
  >> "$BASE/logs/cleanup.log"
