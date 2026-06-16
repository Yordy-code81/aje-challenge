# Panel Administrativo de Clientes - AJE Challenge

Este proyecto es una solución integral Full-Stack (Frontend + Backend + Base de Datos) para el Reto Técnico de AJE. Implementa una arquitectura robusta, escalable y lista para producción utilizando contenedores Docker.

## 🚀 Tecnologías y Arquitectura

### Frontend
- **React 18 + Vite:** Desarrollo rápido y optimizado.
- **TypeScript:** Tipado estricto para mayor seguridad del código.
- **Bootstrap 5:** Diseño UI Premium con utilidades modernas y un *Dark Theme* personalizado.
- **Lucide React:** Iconografía moderna.
- **Nginx (Reverse Proxy):** Servidor web ultraligero que sirve los estáticos y actúa como un API Gateway rutando peticiones hacia el backend sin exponer puertos y evitando errores de CORS.

### Backend
- **Node.js (v22) + Express:** API RESTful robusta.
- **TypeScript:** Estructurado bajo los principios de **Clean Architecture** (Dominio, Casos de Uso, Infraestructura).
- **PostgreSQL 17:** Persistencia de datos relacional.
- **Zod:** Validación estricta de esquemas y payloads.
- **Jest:** Pruebas unitarias para los casos de uso críticos.
- **Swagger:** Documentación interactiva de la API.

### DevOps
- **Docker & Docker Compose:** Contenerización de todo el ecosistema (Postgres, Backend, Frontend, SonarQube).
- **Multi-stage Builds:** Imágenes de Docker altamente optimizadas (Reducen drásticamente el peso de producción excluyendo dependencias de desarrollo).
- **Redes Privadas (`aje_net`):** Comunicación segura entre contenedores de forma aislada.

---

## ⚙️ Requisitos Previos
Para ejecutar este proyecto en tu máquina local, necesitas tener instalado:
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- Opcional: [Git](https://git-scm.com/) para clonar el repositorio.

---

## 🛠️ Instalación y Ejecución

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/Yordy-code81/aje-challenge.git
   cd aje-challenge
   ```

2. **Configurar las Variables de Entorno:**
   Crea un archivo llamado `.env` en la raíz del proyecto. **Debes copiar exactamente el siguiente contenido** para que todos los contenedores se comuniquen correctamente:

   ```env
   # Credenciales de Base de Datos
   POSTGRES_DB=retoDB
   POSTGRES_USER=postgres
   POSTGRES_PASSWORD=postgres
   POSTGRES_PORT=5432
   POSTGRES_HOST=db

   # Puertos expuestos al host
   BACKEND_PORT=3000
   FRONTEND_PORT=5173

   # Integración con Retool
   RETOOL_API_URL=https://retoolapi.dev/rQZztb/clientes
   ```

3. **Levantar los Contenedores:**
   Ejecuta el siguiente comando para construir las imágenes y levantar toda la arquitectura en segundo plano:
   ```bash
   docker-compose up -d --build
   ```

4. **¡Listo! Acceso a los Servicios:**
   Una vez que las descargas y compilaciones finalicen, los servicios estarán disponibles en:
   - 🌐 **Frontend (Panel Web):** [http://localhost:5173](http://localhost:5173)
   - ⚙️ **Backend Swagger Docs:** [http://localhost:3000/api-docs](http://localhost:3000/api-docs)
   - 🔎 **SonarQube:** [http://localhost:9000](http://localhost:9000) (Usuario/Clave: `admin` / `admin`)
   - 🐘 **PostgreSQL:** Accesible localmente en `localhost:5432` con las credenciales del `.env`.

---

## 📡 Sincronización Externa (Retool)
El sistema Backend contiene un script programado que obtiene y centraliza data externa. Actualmente estamos apuntando a la siguiente API simulada (mock) generada a través de Retool API Generator:
- **Endpoint Objetivo:** `https://retoolapi.dev/rQZztb/clientes`

---

## 🏗️ Flujo de CI (Continuous Integration)
El proyecto ha sido diseñado con la calidad de código en mente. Al ejecutar el comando de Docker de Backend, este pasará automáticamente por la etapa de **Pruebas Unitarias (Jest)** antes de generar el *bundle* de producción. Si una prueba falla, el contenedor no se construirá, asegurando código confiable en todo momento.
