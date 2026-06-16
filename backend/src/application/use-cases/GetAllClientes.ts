import { IClienteRepository } from '../../domain/repositories/IClienteRepository';
import { Cliente } from '../../domain/entities/Cliente';

export class GetAllClientes {
  constructor(private clienteRepository: IClienteRepository) {}

  async execute(): Promise<Cliente[]> {
    return await this.clienteRepository.findAll();
  }
}
