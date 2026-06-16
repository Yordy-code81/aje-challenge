# ==========================================
# Stage 1: Build (Compilación de React/Vite)
# ==========================================
FROM node:22-alpine AS builder

WORKDIR /app

# Copiamos solo los archivos de dependencias primero para cachear esta capa
COPY package*.json ./
RUN npm install

# Copiamos el resto del código (respetando el .dockerignore)
COPY . .

# Generamos el bundle de producción (carpeta /dist)
RUN npm run build


# ==========================================
# Stage 2: Production (Servidor Nginx Ligero)
# ==========================================
FROM nginx:alpine

# Limpiamos el html por defecto de Nginx
RUN rm -rf /usr/share/nginx/html/*

# Copiamos el build generado en la etapa anterior
COPY --from=builder /app/dist /usr/share/nginx/html

# Copiamos la configuración personalizada de Nginx para SPAs
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Exponemos el puerto 80 nativo de Nginx
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
