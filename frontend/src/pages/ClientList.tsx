import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { UserPlus, Pencil, Trash2, RefreshCw } from 'lucide-react';
import { ClienteService } from '../services/cliente.service';
import type { Cliente } from '../types/Cliente';
import ConfirmModal from '../components/ConfirmModal';

export default function ClientList() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Estados locales para el modal customizado
  const [modalOpen, setModalOpen] = useState(false);
  const [clientToDelete, setClientToDelete] = useState<number | null>(null);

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

  // Evento que se dispara al clickear Eliminar (abrir popup)
  const triggerDelete = (id: number) => {
    setClientToDelete(id);
    setModalOpen(true);
  };

  // Lógica destructiva que se ejecuta SÓLO si aceptan en el popup
  const confirmDelete = async () => {
    if (clientToDelete === null) return;
    setModalOpen(false); // Cerramos el popup
    try {
      await ClienteService.delete(clientToDelete);
      fetchClientes(); // Recargamos lista
    } catch (err: any) {
      setError(err.message);
    } finally {
      setClientToDelete(null);
    }
  };

  const cancelDelete = () => {
    setModalOpen(false);
    setClientToDelete(null);
  };

  // Formateador de fechas al estándar local
  const formatDate = (dateString?: string) => {
    if (!dateString) return '-';
    try {
      const date = new Date(dateString);
      return new Intl.DateTimeFormat('es-PE', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      }).format(date);
    } catch {
      return dateString;
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="h4 mb-0 fw-bold">Directorio de Clientes</h2>
        
        {/* Filtros / Botones */}
        <div className="d-flex gap-3">
          <button onClick={fetchClientes} className="btn btn-outline-secondary d-inline-flex align-items-center gap-2" disabled={loading} title="Actualizar Datos">
            <RefreshCw size={18} className={loading ? "spin" : ""} /> Refrescar
          </button>
          <Link to="/clientes/nuevo" className="btn btn-primary d-inline-flex align-items-center gap-2">
            <UserPlus size={18} /> Nuevo Cliente
          </Link>
        </div>
      </div>

      {error && <div className="alert alert-danger rounded-3 border-0 bg-opacity-10 text-danger">{error}</div>}

      <div className="table-responsive rounded-3 border border-secondary border-opacity-25">
        {loading ? (
          <div className="p-5 text-center text-secondary">Cargando clientes...</div>
        ) : clientes.length === 0 ? (
          <div className="p-5 text-center text-secondary">No hay clientes registrados. Haz clic en "Nuevo Cliente" para comenzar.</div>
        ) : (
          <table className="table table-dark table-hover align-middle mb-0">
            <thead>
              <tr>
                <th className="border-secondary border-opacity-25 py-3 ps-4">ID</th>
                <th className="border-secondary border-opacity-25 py-3">Nombre Completo</th>
                <th className="border-secondary border-opacity-25 py-3">Email</th>
                <th className="border-secondary border-opacity-25 py-3">Teléfono</th>
                <th className="border-secondary border-opacity-25 py-3">F. Registro</th>
                <th className="border-secondary border-opacity-25 py-3">Estado</th>
                <th className="border-secondary border-opacity-25 py-3 pe-4 text-end">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {clientes.map(cliente => (
                <tr key={cliente.id}>
                  <td className="text-secondary ps-4 border-secondary border-opacity-25">#{cliente.id}</td>
                  <td className="fw-medium border-secondary border-opacity-25">{cliente.nombres}</td>
                  <td className="border-secondary border-opacity-25">{cliente.email}</td>
                  <td className="border-secondary border-opacity-25">{cliente.telefono || '-'}</td>
                  <td className="border-secondary border-opacity-25 text-secondary">{formatDate(cliente.fecha_creacion)}</td>
                  <td className="border-secondary border-opacity-25">
                    <span className={`badge ${cliente.estado === 1 ? 'bg-success bg-opacity-10 text-success border border-success border-opacity-25' : 'bg-danger bg-opacity-10 text-danger border border-danger border-opacity-25'} rounded-pill`}>
                      {cliente.estado === 1 ? 'Activo' : 'Inactivo'}
                    </span>
                  </td>
                  <td className="text-end pe-4 border-secondary border-opacity-25">
                    <div className="d-flex gap-2 justify-content-end">
                      <Link to={`/clientes/editar/${cliente.id}`} className="btn btn-outline-secondary btn-sm d-inline-flex align-items-center" title="Editar">
                        <Pencil size={16} />
                      </Link>
                      <button onClick={() => triggerDelete(cliente.id!)} className="btn btn-danger btn-sm d-inline-flex align-items-center" title="Eliminar">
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

      {/* Componente Modal Renderizado en Pantalla */}
      <ConfirmModal 
        show={modalOpen} 
        title="Confirmar Eliminación" 
        message="¿Estás completamente seguro de que deseas eliminar a este cliente? Esta acción borrará el registro de la Base de Datos y no se puede deshacer."
        confirmText="Sí, Eliminar"
        cancelText="Cancelar"
        onConfirm={confirmDelete} 
        onCancel={cancelDelete} 
      />
    </div>
  );
}
