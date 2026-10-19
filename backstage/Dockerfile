FROM node:22-bookworm-slim AS build
WORKDIR /app
RUN apt-get update && apt-get install -y python3 make g++ build-essential libsqlite3-dev
COPY . .
RUN corepack enable && yarn install
RUN yarn tsc
RUN yarn build:backend

FROM node:22-bookworm-slim
WORKDIR /app
RUN apt-get update && apt-get install -y python3 make g++ build-essential libsqlite3-dev
COPY --from=build /app/.yarn /app/.yarn
COPY --from=build /app/.yarnrc.yml /app/backstage.json ./
COPY --from=build /app/yarn.lock /app/package.json /app/packages/backend/dist/skeleton.tar.gz ./
RUN tar xzf skeleton.tar.gz && rm skeleton.tar.gz
RUN corepack enable && yarn workspaces focus --all --production
ENV NODE_ENV=production
COPY --from=build /app/packages/backend/dist/bundle.tar.gz /app/app-config*.yaml /app/catalog-info.yaml /app/openapi.yaml ./
RUN tar xzf bundle.tar.gz && rm bundle.tar.gz
EXPOSE 7007
CMD ["node", "packages/backend", "--config", "app-config.yaml", "--config", "app-config.production.yaml"]
