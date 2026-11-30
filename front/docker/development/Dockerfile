# ==================================================
# FRONTEND DEVELOPMENT
# ==================================================
FROM node:20-bookworm-slim

WORKDIR /app

COPY package*.json ./
RUN npm ci --ignore-scripts

COPY angular.json ./
COPY tsconfig*.json ./
COPY src ./src

EXPOSE 4200

CMD ["npm", "run", "start", "--", "--host", "0.0.0.0"]
