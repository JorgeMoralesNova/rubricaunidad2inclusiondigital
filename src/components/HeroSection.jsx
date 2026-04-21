// src/components/HeroSection.jsx
// Componente reutilizable para la sección hero (banner principal).
// Recibe props: title, subtitle, ctaText, ctaLink (botón de acción).
// Se usa en la página de inicio para dar un impacto visual fuerte.
import React from 'react';
import { Link } from 'react-router-dom';

function HeroSection({ title, subtitle, ctaText, ctaLink }) {
  return (
    <section className="hero" role="banner" aria-label={title}>
      <h1>{title}</h1>
      <p>{subtitle}</p>
      {ctaText && ctaLink && (
        <Link to={ctaLink} className="btn btn-secondary">
          {ctaText}
        </Link>
      )}
    </section>
  );
}

export default HeroSection;
