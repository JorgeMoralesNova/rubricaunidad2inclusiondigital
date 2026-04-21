// src/pages/LoginPage.jsx
// Página de inicio de sesión. Permite a los usuarios autenticarse
// para acceder a las rutas protegidas (Dashboard, etc.).
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function LoginPage() {
  const [username, setUsername] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  // Manejador del envío del formulario de login
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim()) return;

    // Simulación de datos de usuario autenticado
    const userData = {
      id: 1,
      name: username,
      email: `${username.toLowerCase().replace(/\s/g, '')}@ejemplo.com`,
      role: 'colaborador',
    };

    // Actualizar el estado global de autenticación
    login(userData);

    // Redirigir al dashboard
    navigate('/dashboard');
  };

  return (
    <div className="login-container">
      <h1>Iniciar Sesión</h1>
      <p style={{ textAlign: 'center', color: 'var(--color-text-light)', marginBottom: '1.5rem' }}>
        Accede a tu cuenta para ver el panel de colaborador y recursos exclusivos.
      </p>

      <form onSubmit={handleSubmit} aria-label="Formulario de inicio de sesión">
        <div className="form-group">
          <label htmlFor="username">Nombre de usuario</label>
          <input
            type="text"
            id="username"
            placeholder="Escribe tu nombre"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            aria-required="true"
          />
        </div>
        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
          Ingresar
        </button>
      </form>

      <div className="callout callout-info" style={{ marginTop: '1.5rem' }}>
        <p>
          <strong>Nota:</strong> Este es un login de simulación con fines educativos.
          Escribe cualquier nombre para acceder al Dashboard protegido.
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
