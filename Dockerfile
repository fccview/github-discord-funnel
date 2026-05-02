FROM node:22-alpine

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=8311

COPY package.json yarn.lock ./
RUN corepack enable && yarn install --frozen-lockfile

COPY index.js ./
COPY handlers ./handlers
COPY utils ./utils

EXPOSE 8311

CMD ["node", "index.js"]
