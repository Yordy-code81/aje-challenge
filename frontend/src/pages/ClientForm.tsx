import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import { ClienteService } from '../services/cliente.service';

export default function ClientForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const [formData, setFormData] = useState({
    nombres: '',
    email: '',
    telefono: '',
    estado: 1
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isEditing && id) {
      const fetchClient = async () => {
        try {
          const data = await ClienteService.getById(Number(id));
          setFormData({
            nombres: data.nombres,
            email: data.email,
            telefono: data.telefono || '',
            estado: data.estado
          });
        } catch (err: any) {
          setError(err.message);
        }
      };
      fetchClient();
    }
  }, [id, isEditing]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'estado' ? Number(value) : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      if (isEditing && id) {
        await ClienteService.update(Number(id), formData);
      } else {
        await ClienteService.create(formData);
      }
      navigate('/clientes');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in mx-auto" style={{ maxWidth: '600px' }}>
      <div className="d-flex align-items-center gap-3 mb-4">
        <Link to="/clientes" className="btn btn-outline-secondary rounded-circle d-flex align-items-center justify-content-center p-2">
          <ArrowLeft size={20} />
        </Link>
        <h2 className="h4 mb-0 fw-bold">{isEditing ? 'Editar Cliente' : 'Registrar Nuevo Cliente'}</h2>
      </div>

      {error && <div className="alert alert-danger rounded-3 border-0 bg-opacity-10 text-danger mb-4">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label fw-medium text-secondary">Nombre Completo *</label>
          <input 
            type="text" 
            className="form-control form-control-lg fs-6"
            name="nombres" 
            value={formData.nombres} 
            onChange={handleChange} 
            placeholder="Ej. Juan Pérez"
            required 
          />
        </div>
        
        <div className="mb-3">
          <label className="form-label fw-medium text-secondary">Correo Electrónico *</label>
          <input 
            type="email" 
            className="form-control form-control-lg fs-6"
            name="email" 
            value={formData.email} 
            onChange={handleChange} 
            placeholder="ejemplo@correo.com"
            required 
          />
        </div>

        <div className="mb-3">
          <label className="form-label fw-medium text-secondary">Teléfono</label>
          <input 
            type="tel" 
            className="form-control form-control-lg fs-6"
            name="telefono" 
            value={formData.telefono} 
            onChange={handleChange} 
            placeholder="Opcional"
          />
        </div>

        <div className="mb-4">
          <label className="form-label fw-medium text-secondary">Estado *</label>
          <select className="form-select form-select-lg fs-6" name="estado" value={formData.estado} onChange={handleChange}>
            <option value={1}>Activo</option>
            <option value={0}>Inactivo</option>
          </select>
        </div>

        <div className="d-flex justify-content-end mt-4">
          <button type="submit" className="btn btn-primary btn-lg fs-6 d-inline-flex align-items-center gap-2" disabled={loading}>
            <Save size={18} /> {loading ? 'Guardando...' : 'Guardar Cliente'}
          </button>
        </div>
      </form>
    </div>
  );
}
