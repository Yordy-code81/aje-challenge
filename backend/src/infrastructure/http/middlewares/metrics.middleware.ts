import { Request, Response } from 'express';
import client from 'prom-client';
import responseTime from 'response-time';

// Recopila métricas del sistema operativo de Node.js por defecto (CPU, RAM, Event Loop)
client.collectDefaultMetrics();

// Métrica Personalizada: Contador de peticiones totales
export const httpRequestCounter = new client.Counter({
  name: 'http_requests_total',
  help: 'Número total de peticiones HTTP al servidor',
  labelNames: ['method', 'route', 'status_code'],
});

// Métrica Personalizada: Histograma del tiempo de respuesta
export const httpRequestDurationMicroseconds = new client.Histogram({
  name: 'http_request_duration_ms',
  help: 'Duración de peticiones HTTP en ms',
  labelNames: ['method', 'route', 'status_code'],
  buckets: [10, 50, 100, 250, 500, 1000, 2000, 5000],
});

// Middleware de inyección de métricas para Express
export const metricsMiddleware = responseTime((req: Request, res: Response, time: number) => {
  // Ignorar el propio endpoint de métricas para no hacer un bucle de recolección
  if (req.path === '/api/metrics' || req.path.startsWith('/api-docs')) return;
  
  const route = req.route ? req.route.path : req.path;
  
  // Incrementar el contador
  httpRequestCounter.labels(req.method, route, res.statusCode.toString()).inc();
  
  // Observar la duración en ms
  httpRequestDurationMicroseconds.labels(req.method, route, res.statusCode.toString()).observe(time);
});

// Controlador (Endpoint) para que Prometheus venga a leer las métricas (Scrape)
export const metricsEndpoint = async (req: Request, res: Response) => {
  res.set('Content-Type', client.register.contentType);
  res.end(await client.register.metrics());
};
