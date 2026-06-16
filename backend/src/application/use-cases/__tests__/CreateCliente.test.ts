import { CreateCliente } from '../CreateCliente';
import { IClienteRepository } from '../../../domain/repositories/IClienteRepository';
import { IExternalClientAPI } from '../../../domain/services/IExternalClientAPI';
import { BusinessError } from '../../../domain/errors/BusinessError';

describe('CreateCliente Use Case', () => {
  let createCliente: CreateCliente;
  let mockRepository: jest.Mocked<IClienteRepository>;
  let mockExternalAPI: jest.Mocked<IExternalClientAPI>;

  beforeEach(() => {
    mockRepository = {
      create: jest.fn(),
      findAll: jest.fn(),
      findById: jest.fn(),
      findByEmail: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    };
    mockExternalAPI = {
      createClient: jest.fn(),
      updateClient: jest.fn(),
      deleteClient: jest.fn(),
    };
    createCliente = new CreateCliente(mockRepository, mockExternalAPI);
  });

  it('debe crear un cliente exitosamente', async () => {
    const data = { nombres: 'Juan Perez', email: 'juan@test.com', estado: 1 };
    const randomId = 123;
    mockExternalAPI.createClient.mockResolvedValue({});
    mockRepository.create.mockImplementation(async (c) => ({ ...c, id: randomId } as any));

    const result = await createCliente.execute(data);

    expect(mockExternalAPI.createClient).toHaveBeenCalled();
    expect(mockRepository.create).toHaveBeenCalled();
    expect(result.nombres).toBe('Juan Perez');
  });

  it('debe fallar si los datos no son validos', async () => {
    const data = { nombres: 'J', email: 'invalid-email' };
    
    await expect(createCliente.execute(data as any)).rejects.toThrow(BusinessError);
  });

  it('debe fallar si el servicio externo falla', async () => {
    const data = { nombres: 'Juan Perez', email: 'juan@test.com', estado: 1 };
    mockExternalAPI.createClient.mockRejectedValue(new Error('Network error'));
    
    await expect(createCliente.execute(data)).rejects.toThrow('El servicio externo no está disponible temporalmente.');
  });
});
