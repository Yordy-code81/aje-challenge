FROM node:22-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 5173

# Necesario el flag --host para que Vite exponga la app fuera del contenedor
CMD ["npm", "run", "dev", "--", "--host"]
