import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import ClientList from './pages/ClientList';
import ClientForm from './pages/ClientForm';

function App() {
  return (
    <Router>
      <div className="container animate-fade-in">
        <header className="flex justify-between items-center mb-6">
          <div>
            <h1 style={{ fontSize: '1.75rem', color: 'var(--primary)', marginBottom: '0.25rem' }}>AJE Challenge</h1>
            <p style={{ color: 'var(--text-muted)' }}>Panel Administrativo de Clientes</p>
          </div>
        </header>

        <main className="glass-panel" style={{ padding: '2rem' }}>
          <Routes>
            <Route path="/" element={<Navigate to="/clientes" replace />} />
            <Route path="/clientes" element={<ClientList />} />
            <Route path="/clientes/nuevo" element={<ClientForm />} />
            <Route path="/clientes/editar/:id" element={<ClientForm />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
