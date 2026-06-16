import swaggerJsDoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API REST - Gestión de Clientes AJE',
      version: '1.0.0',
      description: 'Documentación de los endpoints generada para el reto técnico de Fullstack',
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Servidor Local',
      },
    ],
    components: {
      schemas: {
        Cliente: {
          type: 'object',
          properties: {
            id: { type: 'integer' },
            nombres: { type: 'string' },
            email: { type: 'string' },
            telefono: { type: 'string' },
            fecha_creacion: { type: 'string', format: 'date-time' },
            estado: { type: 'integer' },
          },
        },
      },
    },
  },
  apis: ['./src/infrastructure/http/routes/*.ts'],
};

export const swaggerSpec = swaggerJsDoc(options);
