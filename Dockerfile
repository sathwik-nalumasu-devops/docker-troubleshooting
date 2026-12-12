FROM node:22-alpine

WORKDIR /app

# Create a non-root user and remove package managers
RUN addgroup -S appgroup && adduser -S appuser -G appgroup \
    && rm -rf /usr/local/lib/node_modules/npm \
              /usr/local/lib/node_modules/corepack \
    && rm -f /usr/local/bin/npm \
             /usr/local/bin/npx \
             /usr/local/bin/corepack

COPY --chown=appuser:appgroup server.js ./server.js

USER appuser

EXPOSE 3000

CMD ["node", "server.js"]