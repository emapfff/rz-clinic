#!/usr/bin/env bash
# /stack/rz-clinic/deploy/update.sh ghcr.io/owner/repository:commit
# /stack/rz-clinic/deploy/update.sh rollback
set -euo pipefail

cd /stack
exec 9>/stack/.rz-clinic-deploy.lock
flock -n 9 || { echo "Обновление уже выполняется"; exit 1; }

target="${1:?Укажите образ ghcr.io/owner/repository:commit или rollback}"
state=/stack/.rz-clinic-image
previous=/stack/.rz-clinic-previous
manifest=/stack/rz-clinic/deploy/compose.image.yml
test -f "$manifest"
test -f /stack/rz-clinic/.env.production

if [[ "$target" == rollback ]]; then
  target="$(cat "$previous")"
else
  [[ "$target" =~ ^ghcr\.io/[a-z0-9._/-]+:[a-f0-9]{40}$ ]] || {
    echo "Ожидается GHCR-образ с полным номером коммита"; exit 1;
  }
  docker pull "$target"
fi

old_id="$(docker inspect --format '{{.Image}}' rz-clinic)"
backup="rz-clinic-rollback:$(date +%Y%m%d%H%M%S)"
docker tag "$old_id" "$backup"

start_image() {
  RZ_CLINIC_IMAGE="$1" docker compose --project-name stack -f "$manifest" up     -d --no-deps --no-build --pull never --force-recreate --wait --wait-timeout 120 rz-clinic
}

if ! start_image "$target"; then
  echo "Новая версия не прошла проверку. Возвращаем предыдущую."
  start_image "$backup"
  printf '%s\n' "$backup" > "$state"
  exit 1
fi

printf '%s\n' "$backup" > "$previous.tmp"
mv "$previous.tmp" "$previous"
printf '%s\n' "$target" > "$state.tmp"
mv "$state.tmp" "$state"
echo "Сайт обновлён: $target"
echo "Откат: /stack/rz-clinic/deploy/update.sh rollback"
