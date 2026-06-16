import { Request, Response, NextFunction } from 'express';
import { CreateCliente } from '../../../application/use-cases/CreateCliente';
import { GetAllClientes } from '../../../application/use-cases/GetAllClientes';
import { GetClienteById } from '../../../application/use-cases/GetClienteById';
import { UpdateCliente } from '../../../application/use-cases/UpdateCliente';
import { DeleteCliente } from '../../../application/use-cases/DeleteCliente';
import { SequelizeClienteRepository } from '../../database/repositories/SequelizeClienteRepository';
import { RetoolClient } from '../../external/RetoolClient';

const repository = new SequelizeClienteRepository();
const externalAPI = new RetoolClient();

const createClienteUseCase = new CreateCliente(repository, externalAPI);
const getAllClientesUseCase = new GetAllClientes(repository);
const getClienteByIdUseCase = new GetClienteById(repository);
const updateClienteUseCase = new UpdateCliente(repository, externalAPI);
const deleteClienteUseCase = new DeleteCliente(repository, externalAPI);

export class ClienteController {
  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const cliente = await createClienteUseCase.execute(req.body);
      res.status(201).json({ success: true, message: 'Cliente creado exitosamente', data: cliente });
    } catch (error) {
      next(error);
    }
  }

  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const clientes = await getAllClientesUseCase.execute();
      res.status(200).json({ success: true, data: clientes });
    } catch (error) {
      next(error);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = parseInt(req.params.id as string, 10);
      const cliente = await getClienteByIdUseCase.execute(id);
      res.status(200).json({ success: true, data: cliente });
    } catch (error) {
      next(error);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const id = parseInt(req.params.id as string, 10);
      const cliente = await updateClienteUseCase.execute(id, req.body);
      res.status(200).json({ success: true, message: 'Cliente actualizado', data: cliente });
    } catch (error) {
      next(error);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const id = parseInt(req.params.id as string, 10);
      await deleteClienteUseCase.execute(id);
      res.status(200).json({ success: true, message: 'Cliente eliminado exitosamente' });
    } catch (error) {
      next(error);
    }
  }
}
