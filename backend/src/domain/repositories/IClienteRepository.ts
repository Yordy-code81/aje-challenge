import { Cliente } from '../entities/Cliente';

export interface IClienteRepository {
  create(cliente: Cliente): Promise<Cliente>;
  findAll(): Promise<Cliente[]>;
  findById(id: number): Promise<Cliente | null>;
  findByEmail(email: string): Promise<Cliente | null>;
  update(id: number, cliente: Partial<Cliente>): Promise<Cliente | null>;
  delete(id: number): Promise<boolean>;
}
