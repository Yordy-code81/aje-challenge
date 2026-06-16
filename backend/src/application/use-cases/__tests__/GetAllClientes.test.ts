import { GetAllClientes } from '../GetAllClientes';
import { IClienteRepository } from '../../../domain/repositories/IClienteRepository';

describe('GetAllClientes Use Case', () => {
  let getAllClientes: GetAllClientes;
  let mockRepository: jest.Mocked<IClienteRepository>;

  beforeEach(() => {
    mockRepository = {
      create: jest.fn(),
      findAll: jest.fn(),
      findById: jest.fn(),
      findByEmail: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    };
    getAllClientes = new GetAllClientes(mockRepository);
  });

  it('debe retornar una lista de clientes', async () => {
    const clientes: any[] = [{ id: 1, nombres: 'Test' }];
    mockRepository.findAll.mockResolvedValue(clientes);

    const result = await getAllClientes.execute();

    expect(mockRepository.findAll).toHaveBeenCalled();
    expect(result).toHaveLength(1);
    expect(result[0].nombres).toBe('Test');
  });
});
