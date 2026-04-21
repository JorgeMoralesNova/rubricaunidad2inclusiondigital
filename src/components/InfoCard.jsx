// src/components/InfoCard.jsx
// Componente reutilizable para mostrar tarjetas de información.
// Recibe props: icon (emoji), title (título), description (descripción).
// Se usa en múltiples páginas para mantener consistencia visual.
import React from 'react';

function InfoCard({ icon, title, description }) {
  return (
    <article className="info-card" tabIndex={0} aria-label={title}>
      <div className="info-card-icon" aria-hidden="true">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}

export default InfoCard;
