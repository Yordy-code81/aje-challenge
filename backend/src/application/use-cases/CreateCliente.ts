import { IClienteRepository } from '../../domain/repositories/IClienteRepository';
import { IExternalClientAPI } from '../../domain/services/IExternalClientAPI';
import { CreateClienteDTO, CreateClienteSchema } from '../dtos/ClienteDTO';
import { BusinessError } from '../../domain/errors/BusinessError';
import { Cliente } from '../../domain/entities/Cliente';

export class CreateCliente {
  constructor(
    private clienteRepository: IClienteRepository,
    private externalClientAPI: IExternalClientAPI
  ) {}

  async execute(data: CreateClienteDTO): Promise<Cliente> {
    const validation = CreateClienteSchema.safeParse(data);
    if (!validation.success) {
      const issue = validation.error.issues[0];
      const field = issue.path.join('.');
      throw new BusinessError(`${field ? `[${field}] ` : ''}${issue.message}`, 400);
    }

    const emailExistente = await this.clienteRepository.findByEmail(validation.data.email);
    if (emailExistente) {
      throw new BusinessError('El correo electrónico ya se encuentra registrado.', 409);
    }

    const randomId = Math.floor(Math.random() * 1000000) + 1; // ID random > 0

    const clienteToCreate: Cliente = {
      id: randomId,
      nombres: validation.data.nombres,
      email: validation.data.email,
      telefono: validation.data.telefono,
      estado: validation.data.estado,
      fecha_creacion: new Date()
    };

    try {
      await this.externalClientAPI.createClient(clienteToCreate);
    } catch (error: any) {
      if (error.response && error.response.status >= 400 && error.response.status < 500) {
        const extMsg = error.response.data?.message || JSON.stringify(error.response.data);
        throw new BusinessError(`Error desde API Externa: ${extMsg}`, error.response.status);
      }
      throw new BusinessError('El servicio externo no está disponible temporalmente.', 503);
    }

    try {
       const createdCliente = await this.clienteRepository.create(clienteToCreate);
       return createdCliente;
    } catch(error: any) {
       throw error;
    }
  }
}
