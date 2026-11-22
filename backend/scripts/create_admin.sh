#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
read -r -p 'Email admin lokal: ' ghosting_admin_email
read -r -s -p 'Password admin minimal 12 karakter: ' ghosting_admin_password
printf '\n'
if [ "${#ghosting_admin_password}" -lt 12 ]; then
  printf 'Password terlalu pendek.\n' >&2
  exit 1
fi
docker compose exec -T core pocketbase superuser upsert "$ghosting_admin_email" "$ghosting_admin_password" --dir=/pb_data
unset ghosting_admin_password ghosting_admin_email
