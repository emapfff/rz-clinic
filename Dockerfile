# Многоступенчатая сборка: итоговый образ содержит только то,
# что нужно для запуска — без исходников и dev-зависимостей.

# ── 1. Зависимости ───────────────────────────────────────────────────────────
FROM node:20-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

# ── 2. Сборка ────────────────────────────────────────────────────────────────
FROM node:20-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# ВАЖНО: переменные с префиксом NEXT_PUBLIC_ подставляются в код на этапе
# сборки, а не при запуске. Поэтому номер счётчика Метрики передаётся
# сюда как build-аргумент (см. compose.yml).
ARG NEXT_PUBLIC_YM_ID
ENV NEXT_PUBLIC_YM_ID=$NEXT_PUBLIC_YM_ID

ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

# ── 3. Запуск ────────────────────────────────────────────────────────────────
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# Работаем от непривилегированного пользователя, а не от root
RUN addgroup -g 1001 -S nodejs && adduser -S nextjs -u 1001

# Картинки, документы и прочая статика.
#
# chmod обязателен: rsync переносит права с машины разработчика как есть,
# и файл с правами 600 окажется недоступен пользователю nextjs — сайт
# ответит на него 400 Bad Request вместо картинки.
# Флаг X в a+rX ставит бит выполнения только папкам, файлы не трогает.
COPY --from=builder /app/public ./public
RUN chmod -R a+rX ./public

# Минимальный сервер, собранный в режиме standalone
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

CMD ["node", "server.js"]
