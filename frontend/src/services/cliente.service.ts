import type { Cliente } from '../types/Cliente';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export const ClienteService = {
  async getAll(): Promise<Cliente[]> {
    const res = await fetch(`${API_URL}/clientes`);
    if (!res.ok) throw new Error('Error al obtener clientes');
    const data = await res.json();
    return data.data; 
  },

  async getById(id: number): Promise<Cliente> {
    const res = await fetch(`${API_URL}/clientes/${id}`);
    if (!res.ok) throw new Error('Error al obtener cliente');
    const data = await res.json();
    return data.data;
  },

  async create(cliente: Partial<Cliente>): Promise<Cliente> {
    const res = await fetch(`${API_URL}/clientes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(cliente)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Error al crear cliente');
    return data.data;
  },

  async update(id: number, cliente: Partial<Cliente>): Promise<Cliente> {
    const res = await fetch(`${API_URL}/clientes/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(cliente)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Error al actualizar cliente');
    return data.data;
  },

  async delete(id: number): Promise<void> {
    const res = await fetch(`${API_URL}/clientes/${id}`, {
      method: 'DELETE'
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Error al eliminar cliente');
  }
};
