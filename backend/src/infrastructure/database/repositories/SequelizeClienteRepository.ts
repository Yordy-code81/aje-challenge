import { IClienteRepository } from '../../../domain/repositories/IClienteRepository';
import { Cliente } from '../../../domain/entities/Cliente';
import { ClienteModel } from '../models/ClienteModel';

export class SequelizeClienteRepository implements IClienteRepository {
  async create(cliente: Cliente): Promise<Cliente> {
    const created = await ClienteModel.create(cliente);
    return created.toJSON() as Cliente;
  }

  async findAll(): Promise<Cliente[]> {
    const clientes = await ClienteModel.findAll();
    return clientes.map((c: any) => c.toJSON() as Cliente);
  }

  async findById(id: number): Promise<Cliente | null> {
    const cliente = await ClienteModel.findByPk(id);
    if (!cliente) return null;
    return cliente.toJSON() as Cliente;
  }

  async findByEmail(email: string): Promise<Cliente | null> {
    const cliente = await ClienteModel.findOne({ where: { email } });
    if (!cliente) return null;
    return cliente.toJSON() as Cliente;
  }

  async update(id: number, cliente: Partial<Cliente>): Promise<Cliente | null> {
    const [affectedCount] = await ClienteModel.update(cliente, { where: { id } });
    if (affectedCount === 0) return null;
    return this.findById(id);
  }

  async delete(id: number): Promise<boolean> {
    const affectedCount = await ClienteModel.destroy({ where: { id } });
    return affectedCount > 0;
  }
}
