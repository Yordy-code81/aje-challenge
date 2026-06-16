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
    <div className="animate-fade-in" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <div className="flex items-center gap-4 mb-6">
        <Link to="/clientes" className="btn btn-outline" style={{padding: '0.5rem', borderRadius: '50%'}}>
          <ArrowLeft size={20} />
        </Link>
        <h2>{isEditing ? 'Editar Cliente' : 'Registrar Nuevo Cliente'}</h2>
      </div>

      {error && <div className="mb-6 p-4 badge-danger" style={{borderRadius: 'var(--border-radius-sm)'}}>{error}</div>}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Nombre Completo *</label>
          <input 
            type="text" 
            name="nombres" 
            value={formData.nombres} 
            onChange={handleChange} 
            placeholder="Ej. Juan Pérez"
            required 
          />
        </div>
        
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Correo Electrónico *</label>
          <input 
            type="email" 
            name="email" 
            value={formData.email} 
            onChange={handleChange} 
            placeholder="ejemplo@correo.com"
            required 
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Teléfono</label>
          <input 
            type="tel" 
            name="telefono" 
            value={formData.telefono} 
            onChange={handleChange} 
            placeholder="Opcional"
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Estado *</label>
          <select name="estado" value={formData.estado} onChange={handleChange}>
            <option value={1}>Activo</option>
            <option value={0}>Inactivo</option>
          </select>
        </div>

        <div className="mt-6 flex justify-end">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            <Save size={18} /> {loading ? 'Guardando...' : 'Guardar Cliente'}
          </button>
        </div>
      </form>
    </div>
  );
}
