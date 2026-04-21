// src/pages/HomePage.jsx
// Página de inicio de la SPA. Presenta la problemática de inclusión digital
// con un hero impactante, estadísticas clave y tarjetas de navegación.
import React from 'react';
import HeroSection from '../components/HeroSection';
import InfoCard from '../components/InfoCard';

function HomePage() {
  return (
    <main id="main-content">
      {/* Hero Principal */}
      <HeroSection
        title="Inclusión Digital: Un Derecho, No un Privilegio"
        subtitle="Millones de personas en Colombia y Latinoamérica aún no tienen acceso equitativo a la tecnología. Conoce la problemática, sus causas y cómo podemos transformar esta realidad juntos."
        ctaText="Conoce Más"
        ctaLink="/descripcion"
      />

      {/* Estadísticas Clave */}
      <section className="stats-bar" aria-label="Estadísticas sobre brecha digital en Colombia">
        <div className="stat-item">
          <div className="stat-number">53%</div>
          <div className="stat-label">De hogares colombianos con acceso a internet</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">14M</div>
          <div className="stat-label">Personas sin conectividad en zonas rurales</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">40%</div>
          <div className="stat-label">De la población con brecha de habilidades digitales</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">67%</div>
          <div className="stat-label">De empresas con dificultades para digitalizarse</div>
        </div>
      </section>

      {/* Tarjetas de Navegación */}
      <section aria-label="Secciones de la aplicación">
        <h2 style={{ textAlign: 'center', marginBottom: '1.5rem', color: 'var(--color-primary)' }}>
          Explora la Problemática
        </h2>
        <div className="cards-grid">
          <InfoCard
            icon="📖"
            title="Descripción General"
            description="Entiende qué es la inclusión digital, por qué importa y cómo afecta el desarrollo de las comunidades en Colombia y la región."
          />
          <InfoCard
            icon="🔍"
            title="Causas"
            description="Descubre los factores económicos, geográficos, educativos y políticos que generan la brecha digital en nuestro país."
          />
          <InfoCard
            icon="⚠️"
            title="Consecuencias"
            description="Conoce cómo la exclusión digital impacta la educación, el empleo, la salud y la participación ciudadana."
          />
          <InfoCard
            icon="👥"
            title="Población Afectada"
            description="Identifica qué grupos poblacionales son más vulnerables a la exclusión digital y por qué."
          />
          <InfoCard
            icon="📚"
            title="Recursos de Apoyo"
            description="Accede a programas gubernamentales, ONGs e iniciativas que trabajan por la inclusión digital."
          />
          <InfoCard
            icon="💡"
            title="Propuestas de Solución"
            description="Revisa alternativas viables y estrategias concretas para cerrar la brecha digital en Colombia."
          />
        </div>
      </section>

      {/* Callout */}
      <div className="callout callout-warning" role="alert">
        <p>
          <strong>Dato importante:</strong> Según el DANE (2024), la brecha digital entre zonas urbanas y rurales
          en Colombia supera los 30 puntos porcentuales. Mientras que el 63% de la población urbana tiene acceso
          a internet, solo el 29% de la población rural cuenta con este servicio básico.
        </p>
      </div>
    </main>
  );
}

export default HomePage;
