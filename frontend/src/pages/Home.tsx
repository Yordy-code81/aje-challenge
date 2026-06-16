import { Link } from 'react-router-dom';
import { Users, Activity, ShieldCheck, Database } from 'lucide-react';

export default function Home() {
  return (
    <div className="animate-fade-in">
      <header className="mb-5">
        <h1 className="h3 fw-bold text-white mb-2">¡Bienvenido de vuelta, Admin! 👋</h1>
        <p className="text-secondary">Aquí tienes un resumen del estado del sistema AJE Challenge.</p>
      </header>

      <div className="row g-4 mb-5">
        {/* Card 1 */}
        <div className="col-12 col-md-6 col-lg-3">
          <div className="card text-bg-dark border-secondary border-opacity-25 h-100 shadow-sm">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <h6 className="card-subtitle text-secondary">Estado del Backend</h6>
                <div className="p-2 bg-success bg-opacity-10 rounded text-success">
                  <Activity size={20} />
                </div>
              </div>
              <h3 className="card-title text-white">Online</h3>
              <p className="card-text text-success small mb-0">↑ 100% Uptime</p>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="col-12 col-md-6 col-lg-3">
          <div className="card text-bg-dark border-secondary border-opacity-25 h-100 shadow-sm">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <h6 className="card-subtitle text-secondary">Gestión de Clientes</h6>
                <div className="p-2 bg-primary bg-opacity-10 rounded text-primary">
                  <Users size={20} />
                </div>
              </div>
              <h3 className="card-title text-white">Activo</h3>
              <Link to="/clientes" className="text-primary text-decoration-none small stretched-link">Ir al módulo →</Link>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="col-12 col-md-6 col-lg-3">
          <div className="card text-bg-dark border-secondary border-opacity-25 h-100 shadow-sm">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <h6 className="card-subtitle text-secondary">Conexión PostgreSQL</h6>
                <div className="p-2 bg-info bg-opacity-10 rounded text-info">
                  <Database size={20} />
                </div>
              </div>
              <h3 className="card-title text-white">Estable</h3>
              <p className="card-text text-info small mb-0">Localhost:5432</p>
            </div>
          </div>
        </div>

        {/* Card 4 */}
        <div className="col-12 col-md-6 col-lg-3">
          <div className="card text-bg-dark border-secondary border-opacity-25 h-100 shadow-sm">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <h6 className="card-subtitle text-secondary">Retool Integration</h6>
                <div className="p-2 bg-warning bg-opacity-10 rounded text-warning">
                  <ShieldCheck size={20} />
                </div>
              </div>
              <h3 className="card-title text-white">Sincronizado</h3>
              <p className="card-text text-warning small mb-0">Circuit Breaker OK</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="glass-panel p-4 p-md-5 rounded-4 text-center mt-5">
         <h4 className="text-white mb-3 fw-bold">¿Listo para gestionar clientes?</h4>
         <p className="text-secondary mb-4">Usa el menú lateral o el botón de abajo para empezar a realizar operaciones CRUD completas contra la Base de Datos.</p>
         <Link to="/clientes" className="btn btn-primary btn-lg shadow-sm">Acceder al Directorio de Clientes</Link>
      </div>
    </div>
  );
}
