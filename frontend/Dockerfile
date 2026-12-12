FROM oven/bun:1 AS base

FROM base AS install
RUN mkdir -p /temp/prod
COPY bff/package.json bff/bun.lock /temp/prod/
RUN cd /temp/prod && bun install --frozen-lockfile --production

FROM base AS prerelease
COPY --from=install /temp/prod/node_modules node_modules
COPY . .

ENV NODE_ENV=production
RUN cd bff && bun build ./src/index.ts --outdir ./dist --target bun --minify
RUN cd ui && bun build ./src/index.ts --outdir ./dist --target bun --minify && cp -r dist/ ../bff/dist/public/
RUN pwd && ls -lrth

FROM base AS release
COPY --from=install /temp/prod/node_modules node_modules
COPY --from=prerelease /home/bun/app/bff/dist .

USER bun
EXPOSE 3000/tcp
EXPOSE 4343/tcp
ENV PORT=4343
ENTRYPOINT [ "bun", "run", "index.js" ]