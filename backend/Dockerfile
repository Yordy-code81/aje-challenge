# --- STAGE 1: Builder (Construcción y Pruebas) ---
FROM node:22-alpine AS builder

WORKDIR /app

# Instalamos TODAS las dependencias (incluyendo devDependencies para compilar y probar)
COPY package*.json ./
RUN npm install

# Copiamos el código fuente
COPY . .

# Ejecutamos pruebas unitarias (si falla, aborta el build)
RUN npm test

# Compilamos TypeScript a JavaScript
RUN npm run build


# --- STAGE 2: Producción (Imagen final ligera) ---
FROM node:22-alpine

WORKDIR /app

# Seteamos el entorno a producción
ENV NODE_ENV=production

# Copiamos solo el package.json
COPY package*.json ./

# Instalamos SOLO las dependencias de producción (ignoramos jest, typescript, ts-node, etc.)
RUN npm install --omit=dev

# Copiamos la carpeta compilada desde la etapa "builder"
COPY --from=builder /app/dist ./dist

# Exponemos el puerto
EXPOSE 3000

# Iniciamos la aplicación
CMD ["npm", "start"]
