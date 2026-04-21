// src/App.jsx
// Componente principal de la aplicación SPA Inclusión Digital.
// Define todas las rutas públicas y protegidas usando React Router.
// Las rutas protegidas están anidadas dentro del componente RutaProtegida.
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import RutaProtegida from './components/RutaProtegida';

// Importar páginas
import HomePage from './pages/HomePage';
import DescripcionPage from './pages/DescripcionPage';
import CausasPage from './pages/CausasPage';
import ConsecuenciasPage from './pages/ConsecuenciasPage';
import PoblacionPage from './pages/PoblacionPage';
import RecursosPage from './pages/RecursosPage';
import PropuestasPage from './pages/PropuestasPage';
import FAQPage from './pages/FAQPage';
import ContactoPage from './pages/ContactoPage';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  return (
    <div className="app-container">
      {/* Link de accesibilidad: permite saltar al contenido principal */}
      <a href="#main-content" className="skip-link">
        Saltar al contenido principal
      </a>

      {/* Barra de navegación visible en todas las páginas */}
      <NavBar />

      {/* Contenido principal con las rutas */}
      <main className="main-content">
        <Routes>
          {/* --- Rutas Públicas --- */}
          <Route path="/" element={<HomePage />} />
          <Route path="/descripcion" element={<DescripcionPage />} />
          <Route path="/causas" element={<CausasPage />} />
          <Route path="/consecuencias" element={<ConsecuenciasPage />} />
          <Route path="/poblacion" element={<PoblacionPage />} />
          <Route path="/recursos" element={<RecursosPage />} />
          <Route path="/propuestas" element={<PropuestasPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/contacto" element={<ContactoPage />} />
          <Route path="/login" element={<LoginPage />} />

          {/* --- Rutas Protegidas --- */}
          {/* Requieren autenticación. Si el usuario no está logueado,
              RutaProtegida redirige automáticamente a /login */}
          <Route element={<RutaProtegida />}>
            <Route path="/dashboard" element={<DashboardPage />} />
          </Route>

          {/* --- Ruta 404 (Catch-all) --- */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      {/* Pie de página visible en todas las páginas */}
      <Footer />
    </div>
  );
}

export default App;
