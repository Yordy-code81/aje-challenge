import { IClienteRepository } from '../../domain/repositories/IClienteRepository';
import { IExternalClientAPI } from '../../domain/services/IExternalClientAPI';
import { BusinessError } from '../../domain/errors/BusinessError';

export class DeleteCliente {
  constructor(
    private clienteRepository: IClienteRepository,
    private externalClientAPI: IExternalClientAPI
  ) {}

  async execute(id: number): Promise<boolean> {
    const existingCliente = await this.clienteRepository.findById(id);
    if (!existingCliente) {
      throw new BusinessError(`El cliente con id ${id} no existe.`, 404);
    }

    try {
      await this.externalClientAPI.deleteClient(id);
    } catch (error: any) {
      if (error.response && error.response.status >= 400 && error.response.status < 500) {
        const extMsg = error.response.data?.message || JSON.stringify(error.response.data);
        throw new BusinessError(`Error desde API Externa: ${extMsg}`, error.response.status);
      }
      throw new BusinessError('El servicio externo no está disponible temporalmente.', 503);
    }

    const deleted = await this.clienteRepository.delete(id);
    if (!deleted) throw new BusinessError('No se pudo eliminar el cliente.', 500);

    return true;
  }
}
