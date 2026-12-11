# ==================================================
# FRONTEND DEVELOPMENT
# ==================================================
FROM node:20-bookworm-slim

WORKDIR /app

RUN chown node:node /app

# Non root privilèges execution
USER node

COPY --chown=node:node package*.json ./
RUN npm ci --ignore-scripts

COPY --chown=node:node angular.json ./
COPY --chown=node:node tsconfig*.json ./
COPY --chown=node:node src ./src

EXPOSE 4200

CMD ["npm", "run", "start", "--", "--host", "0.0.0.0"]
