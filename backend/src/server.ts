import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './infrastructure/swagger/swagger.config';
import clienteRoutes from './infrastructure/http/routes/cliente.routes';
import { errorHandler } from './infrastructure/http/middlewares/errorHandler';
import { metricsMiddleware, metricsEndpoint } from './infrastructure/http/middlewares/metrics.middleware';
import { sequelize } from './infrastructure/database/sequelize';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));
app.use(metricsMiddleware); // Middleware de Observabilidad (Prometheus)

// Documentación de Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Endpoint exclusivo para que Prometheus consuma las métricas
app.get('/api/metrics', metricsEndpoint);

// Rutas del reto
app.use('/api/clientes', clienteRoutes);

// Manejo global de errores HTTP
app.use(errorHandler);

// Iniciar Base de Datos y Servidor
const startServer = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync(); // Sincroniza los modelos (idealmente usar migraciones en prod)
    console.log('Conexión a la base de datos PostgreSQL establecida correctamente.');

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
      console.log(`Swagger Open API Docs: http://localhost:${PORT}/api-docs`);
    });
  } catch (error) {
    console.error('No se pudo conectar a la base de datos:', error);
  }
};

startServer();
