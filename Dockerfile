FROM node:22-alpine

WORKDIR /app

RUN addgroup -S appgroup && adduser -S appuser -G appgroup

COPY --chown=appuser:appgroup server.js ./server.js

USER appuser

EXPOSE 3000

CMD ["node", "server.js"]
