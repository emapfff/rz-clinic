# Развёртывание сайта rz-clinic.ru

Сайт запускается в Docker, за обратным прокси Traefik. Traefik сам получает
и продлевает SSL-сертификаты Let's Encrypt — вручную ничего обновлять не нужно.

Сервер: VPS с Ubuntu 24.04. Размер памяти подбирается по фактической нагрузке.
При использовании готовых образов сборка выполняется в GitHub Actions.

## Обновление готовыми образами из GitHub

Для новых выпусков используем workflow `.github/workflows/image.yml`.
Он собирает Linux amd64 образ из ветки `main` и публикует его в GHCR
с тегом полного номера коммита. На сервере образ запускается через
`deploy/compose.image.yml`. Скрипт `deploy/update.sh` теперь работает с Docker.

### Первое подключение

1. Создайте пустой приватный репозиторий GitHub и загрузите текущий проект.
   Файлы окружения и локальные резервные копии исключены через .gitignore.
2. Если используется Метрика, задайте переменную репозитория `NEXT_PUBLIC_YM_ID`
   в Settings → Secrets and variables → Actions → Variables.
3. Откройте Actions → Build clinic image. Успешный запуск выведет команду обновления
   в Summary. GHCR получает имя репозитория в нижнем регистре.
4. Для скачивания приватного образа создайте GitHub PAT classic с `read:packages`,
   разрешите доступ к пакету и при необходимости SSO организации. На сервере
   выполните `docker login ghcr.io -u ВАШ_ЛОГИН` и введите токен в приглашении.
5. Загрузите `deploy/update.sh` и `deploy/compose.image.yml` в
   `/stack/rz-clinic/deploy/`. У скрипта должно быть право выполнения.
6. Проверьте переменные в `/stack/rz-clinic/.env.production`:
   `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `SMARTCAPTCHA_SITE_KEY`,
   `SMARTCAPTCHA_SECRET_KEY`. Доступ к файлу — 600.
7. Сохраните резервную копию текущей папки проекта и /stack/compose.yml.
   Запустите команду из Summary workflow.

Пример команды (замените имя и номер коммита значениями из Actions):

```bash
/stack/rz-clinic/deploy/update.sh ghcr.io/owner/repository:FULL_COMMIT_SHA
```

Скрипт скачивает образ до перезапуска, сохраняет предыдущий образ локальным
тегом, ждёт healthy до 120 секунд и при ошибке запуска возвращает прежний образ.
Изменяется только сервис rz-clinic. Секреты остаются в .env.production.
Схема предполагает существующие контейнер rz-clinic, сеть letsencrypt,
настройки Traefik и Docker Compose с поддержкой --wait.

Состояние последнего успешного выпуска записывается в /stack/.rz-clinic-image,
предыдущий образ — в /stack/.rz-clinic-previous. Не удаляйте rollback-образы
при очистке Docker. Откат использует текущее окружение и текущую конфигурацию
Compose, поэтому перед изменением этих файлов сохраняйте их отдельно.

```bash
/stack/rz-clinic/deploy/update.sh rollback
```

После перехода запускайте обновления через update.sh. Старый /stack/compose.yml
остаётся резервной конфигурацией для сборки на сервере.

---

## Структура на сервере

```
/stack/
├── compose.yml              # описание обоих контейнеров
├── .env                     # номер счётчика Метрики
├── traefik/
│   ├── traefik.yml          # настройки прокси
│   ├── dynamic/
│   │   └── tls.yml          # версии TLS
│   └── acme.json            # сертификаты (создаётся сам)
└── rz-clinic/               # код сайта
    ├── Dockerfile
    ├── .env.production      # токен Telegram
    └── ...
```

---

## Шаг 1. Ставим Docker

```bash
apt update && apt upgrade -y
```

```bash
curl -fsSL https://get.docker.com | sh
```

```bash
docker network create letsencrypt
```

Проверка — должны вывестись две версии:

```bash
docker --version && docker compose version
```

---

## Шаг 2. Загружаем код

### Вариант А — через Git (рекомендуется)

На **своём компьютере** создайте приватный репозиторий на GitHub и отправьте код:

```bash
cd "/Users/emildavlityarov/Ramazanova Clinic/ortodont" && git init && git add . && git commit -m "Первая версия сайта"
```

```bash
git remote add origin https://github.com/ВАШ_ЛОГИН/rz-clinic.git && git branch -M main && git push -u origin main
```

На **сервере**:

```bash
mkdir -p /stack && git clone https://github.com/ВАШ_ЛОГИН/rz-clinic.git /stack/rz-clinic
```

### Вариант Б — напрямую

Выполнять на **своём компьютере**:

```bash
rsync -avz --exclude node_modules --exclude .next --exclude .env.local --exclude src "/Users/emildavlityarov/Ramazanova Clinic/ortodont/" root@ВАШ_IP:/stack/rz-clinic/
```

---

## Шаг 3. Раскладываем конфиги

Файлы лежат в репозитории, в папке `deploy/`. На **сервере**:

```bash
mkdir -p /stack/traefik/dynamic && cp /stack/rz-clinic/deploy/compose.yml /stack/compose.yml && cp /stack/rz-clinic/deploy/traefik/traefik.yml /stack/traefik/traefik.yml && cp /stack/rz-clinic/deploy/traefik/dynamic/tls.yml /stack/traefik/dynamic/tls.yml
```

Откройте `traefik.yml` и проверьте адрес почты — на него приходят
предупреждения об истечении сертификата:

```bash
nano /stack/traefik/traefik.yml
```

Файл `acme.json` создавать вручную **не нужно** — Traefik сделает его сам
с правильными правами доступа. Если создать его через `touch`, права будут
слишком открытыми и Traefik откажется стартовать.

---

## Шаг 4. Прописываем секреты

Токен Telegram-бота:

```bash
nano /stack/rz-clinic/.env.production
```

Впишите значения из локального файла `.env.local`:

```
TELEGRAM_BOT_TOKEN=ваш_токен
TELEGRAM_CHAT_ID=ваш_chat_id
```

Закрываем файл от посторонних:

```bash
chmod 600 /stack/rz-clinic/.env.production
```

### Яндекс.Метрика

Счётчик встроен, но включается только при указанном номере. Заведите его на
[metrika.yandex.ru](https://metrika.yandex.ru/) для адреса `rz-clinic.ru`
и создайте отдельный файл:

```bash
nano /stack/.env
```

```
NEXT_PUBLIC_YM_ID=номер_счётчика
```

Почему отдельный файл, а не вместе с токеном: переменные с префиксом
`NEXT_PUBLIC_` вшиваются в код **на этапе сборки**, поэтому передаются
через `build.args`. Если положить номер рядом с токеном Telegram —
счётчик не заработает.

Без этого файла Метрика просто не подключится, сайт будет работать как обычно.

---

## Шаг 5. Направляем домен на сервер

В панели управления доменом создайте две записи:

| Тип | Имя | Значение |
|---|---|---|
| A | `@` | IP-адрес сервера |
| A | `www` | IP-адрес сервера |

**Это нужно сделать до запуска**, иначе Let's Encrypt не сможет проверить
домен и не выдаст сертификат.

Проверить, что DNS обновился (может занять от 15 минут до нескольких часов):

```bash
getent hosts rz-clinic.ru
```

Команда должна вернуть IP вашего сервера.

---

## Шаг 6. Запускаем

```bash
cd /stack && docker compose up -d --build
```

Первая сборка занимает 3–5 минут. Смотрим, что происходит:

```bash
docker compose logs -f
```

Признак успеха — в логах Traefik появится строка про успешное получение
сертификата, а контейнер `rz-clinic` напишет `Ready in ...ms`.
Выйти из просмотра логов: `Ctrl+C`.

Проверяем статус:

```bash
docker compose ps
```

Оба контейнера должны быть в состоянии `Up`, у `rz-clinic` — ещё и `healthy`.

Сайт открывается: **https://rz-clinic.ru**

---

## Обновление сайта

Через Git:

```bash
cd /stack/rz-clinic && git pull && cd /stack && docker compose up -d --build rz-clinic
```

Пересобирается только контейнер сайта, Traefik не перезапускается —
значит, сертификаты не трогаются и простоя почти нет.

---

## Полезные команды

| Что нужно | Команда |
|---|---|
| Статус контейнеров | `cd /stack && docker compose ps` |
| Логи сайта | `docker logs -f rz-clinic` |
| Логи прокси | `docker logs -f traefik` |
| Перезапустить сайт | `docker restart rz-clinic` |
| Занятая память | `docker stats --no-stream` |
| Освободить место | `docker system prune -af` |

---

## Защита сервера

```bash
ufw allow OpenSSH && ufw allow 80/tcp && ufw allow 443/tcp && ufw --force enable
```

```bash
apt install -y fail2ban && systemctl enable --now fail2ban
```

---

## Если что-то не работает

**Сертификат не выдаётся**
Почти всегда причина — DNS ещё не обновился. Проверьте
`getent hosts rz-clinic.ru`: команда должна вернуть IP сервера.
Также убедитесь, что порт 80 открыт — Let's Encrypt проверяет домен именно
через него, даже если сайт работает по HTTPS.

**Ошибка «network letsencrypt not found»**
Сеть не создана:
```bash
docker network create letsencrypt
```

**Traefik не стартует, в логах жалоба на права acme.json**
```bash
chmod 600 /stack/traefik/acme.json && docker restart traefik
```

**Сборка падает с «JavaScript heap out of memory»**
Не хватает памяти. Добавьте файл подкачки:
```bash
fallocate -l 2G /swapfile && chmod 600 /swapfile && mkswap /swapfile && swapon /swapfile && echo '/swapfile none swap sw 0 0' >> /etc/fstab
```

**Форма не отправляет заявки в Telegram**
```bash
docker exec rz-clinic env | grep TELEGRAM
```
Если переменных нет — проверьте `/stack/rz-clinic/.env.production`
и пересоберите: `cd /stack && docker compose up -d --build rz-clinic`

**Метрика не считает посещения**
Номер счётчика подставляется при сборке. Убедитесь, что `/stack/.env`
существует, и пересоберите контейнер (обычный restart не поможет).

---

## Итоговые расходы

| Статья | Стоимость |
|---|---|
| VPS (2 ГБ RAM) | ~400 ₽/мес |
| Домен | ~200–900 ₽/год |
| SSL-сертификат | бесплатно |

---

## Приложение: вариант без Docker

Если понадобится развернуть сайт на обычном сервере без контейнеров,
в папке `deploy/` остались конфиги для связки Nginx + PM2:
`nginx.conf`, `ecosystem.config.js` и `update.sh`.

### Капча для онлайн-записи

Создайте [Yandex SmartCaptcha](https://yandex.cloud/ru/docs/smartcaptcha/quickstart) и
укажите разрешённые домены сайта. Для локальной проверки используйте отдельную
капчу с разрешённым локальным хостом. Добавьте ключи в локальный `.env.local`
и в файл окружения сервиса на сервере.

```dotenv
SMARTCAPTCHA_SITE_KEY=
SMARTCAPTCHA_SECRET_KEY=
```

Перезапустите локальный Next.js или пересоздайте контейнер после изменения
окружения. Ключи читаются при запуске, для их замены образ пересобирать не нужно.
При отсутствии ключей запись через сайт недоступна, форма предлагает телефон.
