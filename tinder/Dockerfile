FROM node:22-alpine

WORKDIR /app

# Copy root package files
COPY package*.json ./

# Copy tinder package files
COPY tinder/package*.json ./tinder/

# Install dependencies
RUN npm ci

# Copy source code
COPY tinder/ ./tinder/

# Build tinder package
RUN npm run build -w tinder

EXPOSE 3000

CMD ["npm", "run", "start:prod", "-w", "tinder"]
