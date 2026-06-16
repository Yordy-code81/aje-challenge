import { Cliente } from '../entities/Cliente';

export interface IExternalClientAPI {
  createClient(cliente: Cliente): Promise<any>;
  updateClient(id: number, cliente: Partial<Cliente>): Promise<any>;
  deleteClient(id: number): Promise<any>;
}
