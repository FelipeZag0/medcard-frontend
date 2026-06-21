import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import Landing from './pages/Landing/Landing';
import Login from './pages/Login/Login';
import Cadastro from './pages/Cadastro/Cadastro';
import Dashboard from './pages/Dashboard/Dashboard';
import Perfil from './pages/Perfil/Perfil';
import QRCode from './pages/QRCode/QRCode';
import SenhaPublica from './pages/SenhaPublica/SenhaPublica';
import Conta from './pages/Conta/Conta';
import Public from './pages/Public/Public';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/cadastro" element={<Cadastro />} />
      <Route path="/p/:slug" element={<Public />} />

      <Route path="/dashboard"    element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/perfil"       element={<ProtectedRoute><Perfil /></ProtectedRoute>} />
      <Route path="/qrcode"       element={<ProtectedRoute><QRCode /></ProtectedRoute>} />
      <Route path="/senha-publica" element={<ProtectedRoute><SenhaPublica /></ProtectedRoute>} />
      <Route path="/conta"        element={<ProtectedRoute><Conta /></ProtectedRoute>} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
