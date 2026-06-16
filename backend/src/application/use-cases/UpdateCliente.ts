import { IClienteRepository } from '../../domain/repositories/IClienteRepository';
import { IExternalClientAPI } from '../../domain/services/IExternalClientAPI';
import { UpdateClienteDTO, UpdateClienteSchema } from '../dtos/ClienteDTO';
import { BusinessError } from '../../domain/errors/BusinessError';
import { Cliente } from '../../domain/entities/Cliente';

export class UpdateCliente {
  constructor(
    private clienteRepository: IClienteRepository,
    private externalClientAPI: IExternalClientAPI
  ) {}

  async execute(id: number, data: UpdateClienteDTO): Promise<Cliente> {
    const validation = UpdateClienteSchema.safeParse(data);
    if (!validation.success) {
      const issue = validation.error.issues[0];
      const field = issue.path.join('.');
      throw new BusinessError(`${field ? `[${field}] ` : ''}${issue.message}`, 400);
    }

    const existingCliente = await this.clienteRepository.findById(id);
    if (!existingCliente) {
      throw new BusinessError(`El cliente con id ${id} no existe.`, 404);
    }

    if (validation.data.email) {
      const emailExistente = await this.clienteRepository.findByEmail(validation.data.email);
      if (emailExistente && emailExistente.id !== id) {
        throw new BusinessError('El correo electrónico ya se encuentra registrado.', 409);
      }
    }

    try {
      await this.externalClientAPI.updateClient(id, validation.data);
    } catch (error: any) {
      if (error.response && error.response.status >= 400 && error.response.status < 500) {
        const extMsg = error.response.data?.message || JSON.stringify(error.response.data);
        throw new BusinessError(`Error desde API Externa: ${extMsg}`, error.response.status);
      }
      throw new BusinessError('El servicio externo no está disponible temporalmente.', 503);
    }

    try {
      const updatedCliente = await this.clienteRepository.update(id, validation.data);
      if (!updatedCliente) throw new BusinessError('No se pudo actualizar el cliente.', 500);
      return updatedCliente;
    } catch(error: any) {
      throw error;
    }
  }
}
