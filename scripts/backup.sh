#!/bin/bash
set -euo pipefail

BASE="$HOME/devops-automation"
DATE=$(date +%Y-%m-%d_%H-%M-%S)
BACKUP="$BASE/backups/backup_$DATE"

mkdir -p "$BACKUP"

docker inspect devops-app > "$BACKUP/container-config.json"
docker logs --timestamps devops-app > "$BACKUP/application.log" 2>&1

tar -czf "$BACKUP.tar.gz" -C "$BASE/backups" "backup_$DATE"

rm -r "$BACKUP"

echo "$(date) - Backup completed: $BACKUP.tar.gz" >> "$BASE/logs/backup.log"
