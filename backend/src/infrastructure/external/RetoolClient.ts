import axios from 'axios';
import CircuitBreaker from 'opossum';
import { IExternalClientAPI } from '../../domain/services/IExternalClientAPI';
import { Cliente } from '../../domain/entities/Cliente';

export class RetoolClient implements IExternalClientAPI {
  private apiUrl: string;
  private breaker: CircuitBreaker;

  constructor() {
    this.apiUrl = process.env.RETOOL_API_URL || 'https://retoolapi.dev/default/clientes';

    const breakerOptions = {
      timeout: 3000,
      errorThresholdPercentage: 50,
      resetTimeout: 5000,
      errorFilter: (err: any) => {
        if (err && err.response && err.response.status >= 400 && err.response.status < 500) {
          return true; // Ignorar errores de cliente para no abrir el circuito
        }
        return false;
      }
    };

    const requestFunction = async (config: any) => {
      const response = await axios(config);
      return response.data;
    };

    this.breaker = new CircuitBreaker(requestFunction, breakerOptions);

    this.breaker.fallback((err: any) => {
      if (err && err.response && err.response.status >= 400 && err.response.status < 500) {
        throw err; // Relanza el error original de Axios (errores controlados)
      }
      throw new Error('Circuit Breaker Fallback: El servicio externo no está disponible temporalmente.');
    });
  }

  async createClient(cliente: Cliente): Promise<any> {
    return this.breaker.fire({
      method: 'POST',
      url: this.apiUrl,
      data: cliente,
    });
  }

  async updateClient(id: number, cliente: Partial<Cliente>): Promise<any> {
    return this.breaker.fire({
      method: 'PUT',
      url: `${this.apiUrl}/${id}`,
      data: cliente,
    });
  }

  async deleteClient(id: number): Promise<any> {
    return this.breaker.fire({
      method: 'DELETE',
      url: `${this.apiUrl}/${id}`,
    });
  }
}
