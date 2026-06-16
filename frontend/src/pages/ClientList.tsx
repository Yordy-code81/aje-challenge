import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { UserPlus, Pencil, Trash2 } from 'lucide-react';
import { ClienteService } from '../services/cliente.service';
import type { Cliente } from '../types/Cliente';

export default function ClientList() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchClientes = async () => {
    try {
      setLoading(true);
      const data = await ClienteService.getAll();
      setClientes(data);
      setError(null);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClientes();
  }, []);

  const handleDelete = async (id: number) => {
    if (!window.confirm('¿Estás seguro de eliminar este cliente permanentemente?')) return;
    try {
      await ClienteService.delete(id);
      fetchClientes(); // Refresh list
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <h2>Directorio de Clientes</h2>
        <Link to="/clientes/nuevo" className="btn btn-primary">
          <UserPlus size={18} /> Nuevo Cliente
        </Link>
      </div>

      {error && <div className="mb-4 p-4 badge-danger" style={{borderRadius: 'var(--border-radius-sm)'}}>{error}</div>}

      <div className="table-container">
        {loading ? (
          <div className="p-6 text-center" style={{color: 'var(--text-muted)'}}>Cargando clientes...</div>
        ) : clientes.length === 0 ? (
          <div className="p-6 text-center" style={{color: 'var(--text-muted)'}}>No hay clientes registrados. Haz clic en "Nuevo Cliente" para comenzar.</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre Completo</th>
                <th>Email</th>
                <th>Teléfono</th>
                <th>Estado</th>
                <th style={{textAlign: 'right'}}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {clientes.map(cliente => (
                <tr key={cliente.id}>
                  <td style={{color: 'var(--text-muted)'}}>#{cliente.id}</td>
                  <td style={{fontWeight: 500}}>{cliente.nombres}</td>
                  <td>{cliente.email}</td>
                  <td>{cliente.telefono || '-'}</td>
                  <td>
                    <span className={`badge ${cliente.estado === 1 ? 'badge-success' : 'badge-danger'}`}>
                      {cliente.estado === 1 ? 'Activo' : 'Inactivo'}
                    </span>
                  </td>
                  <td style={{textAlign: 'right'}}>
                    <div className="flex gap-2 justify-end">
                      <Link to={`/clientes/editar/${cliente.id}`} className="btn btn-outline" style={{padding: '0.4rem 0.6rem'}} title="Editar">
                        <Pencil size={16} />
                      </Link>
                      <button onClick={() => handleDelete(cliente.id)} className="btn btn-danger" style={{padding: '0.4rem 0.6rem'}} title="Eliminar">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
