import { Outlet, NavLink } from 'react-router-dom';
import { Home, Users, LayoutDashboard } from 'lucide-react';

export default function Layout() {
  return (
    <div className="d-flex" style={{ minHeight: '100vh' }}>
      {/* Sidebar Oscuro Premium */}
      <aside className="d-flex flex-column p-3 text-white" style={{ width: '280px', backgroundColor: '#1e293b', borderRight: '1px solid var(--bs-border-color)' }}>
        <div className="d-flex align-items-center mb-4 mt-2 px-2 gap-3">
          <div className="bg-primary rounded-circle d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
            <LayoutDashboard size={20} />
          </div>
          <span className="fs-5 fw-bold text-white">AJE Panel</span>
        </div>

        <hr className="border-secondary opacity-25" />

        <ul className="nav nav-pills flex-column mb-auto mt-2 gap-2">
          <li className="nav-item">
            <NavLink to="/home" className={({isActive}) => `nav-link d-flex align-items-center gap-3 ${isActive ? 'active bg-primary text-white fw-medium' : 'text-white text-opacity-75'}`}>
              <Home size={20} /> Inicio
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/clientes" className={({isActive}) => `nav-link d-flex align-items-center gap-3 ${isActive ? 'active bg-primary text-white fw-medium' : 'text-white text-opacity-75'}`}>
              <Users size={20} /> Clientes
            </NavLink>
          </li>
        </ul>

        <hr className="border-secondary opacity-25" />
        
        {/* Mocked User Profile */}
        <div className="d-flex align-items-center px-2 py-2 mt-2 gap-3">
          <img src="https://ui-avatars.com/api/?name=Admin+AJE&background=3b82f6&color=fff" alt="Avatar" width="40" height="40" className="rounded-circle" />
          <div className="d-flex flex-column">
            <strong className="text-white" style={{fontSize: '0.9rem'}}>Admin AJE</strong>
            <span className="text-white text-opacity-50" style={{fontSize: '0.75rem'}}>admin@aje.com</span>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow-1 p-4 overflow-auto" style={{ backgroundColor: 'var(--bs-body-bg)' }}>
        <div className="container-fluid py-2">
           <Outlet />
        </div>
      </main>
    </div>
  );
}
