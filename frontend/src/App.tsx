import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import ClientList from './pages/ClientList';
import ClientForm from './pages/ClientForm';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          {/* Default redirect to home */}
          <Route index element={<Navigate to="/home" replace />} />
          
          <Route path="home" element={<Home />} />
          
          <Route path="clientes" element={<ClientList />} />
          <Route path="clientes/nuevo" element={<ClientForm />} />
          <Route path="clientes/editar/:id" element={<ClientForm />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
