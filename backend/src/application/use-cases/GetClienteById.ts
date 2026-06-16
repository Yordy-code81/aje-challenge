import { IClienteRepository } from '../../domain/repositories/IClienteRepository';
import { Cliente } from '../../domain/entities/Cliente';
import { BusinessError } from '../../domain/errors/BusinessError';

export class GetClienteById {
  constructor(private clienteRepository: IClienteRepository) {}

  async execute(id: number): Promise<Cliente> {
    const cliente = await this.clienteRepository.findById(id);
    if (!cliente) {
      throw new BusinessError(`El cliente con id ${id} no existe.`, 404);
    }
    return cliente;
  }
}
