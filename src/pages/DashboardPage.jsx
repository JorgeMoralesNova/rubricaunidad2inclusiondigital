// src/pages/DashboardPage.jsx
// Página protegida: Panel de colaborador.
// Solo accesible para usuarios autenticados.
// Muestra estadísticas y opciones de participación.
import React from 'react';
import { useAuth } from '../context/AuthContext';

function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="page-container">
      <h1>Panel de Colaborador</h1>

      <section className="content-section">
        <h2>Bienvenido, {user?.name}</h2>
        <p>
          Este es tu espacio como colaborador del proyecto de Inclusión Digital. Desde aquí puedes
          acceder a recursos exclusivos, hacer seguimiento a las métricas de impacto y coordinar
          acciones de voluntariado digital en tu comunidad.
        </p>
      </section>

      <section className="content-section">
        <h2>Métricas de Impacto</h2>
        <div className="dashboard-grid">
          <div className="dashboard-card">
            <h3>1,247</h3>
            <p>Personas capacitadas este mes</p>
          </div>
          <div className="dashboard-card">
            <h3>34</h3>
            <p>Comunidades conectadas</p>
          </div>
          <div className="dashboard-card">
            <h3>89</h3>
            <p>Voluntarios activos</p>
          </div>
          <div className="dashboard-card">
            <h3>12</h3>
            <p>Proyectos en ejecución</p>
          </div>
        </div>
      </section>

      <section className="content-section">
        <h2>Acciones Disponibles</h2>
        <ul className="styled-list">
          <li>
            <strong>Reportar brecha digital:</strong> Informa sobre comunidades sin conectividad
            o con acceso limitado a la tecnología en tu zona.
          </li>
          <li>
            <strong>Sugerir recurso:</strong> Propón programas, herramientas u organizaciones
            que deban ser incluidos en nuestro directorio de recursos.
          </li>
          <li>
            <strong>Inscribirse como voluntario:</strong> Únete al equipo de formadores
            digitales que acompañan a comunidades en su proceso de inclusión.
          </li>
          <li>
            <strong>Compartir propuesta:</strong> Presenta ideas innovadoras para cerrar
            la brecha digital en tu municipio o departamento.
          </li>
        </ul>
      </section>

      <div className="callout callout-success">
        <p>
          <strong>Tu rol:</strong> Como colaborador registrado, eres parte fundamental de la red
          de ciudadanos comprometidos con la inclusión digital en Colombia. Cada acción cuenta
          para construir un país más conectado y equitativo.
        </p>
      </div>
    </div>
  );
}

export default DashboardPage;
