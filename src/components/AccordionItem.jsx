// src/components/AccordionItem.jsx
// Componente reutilizable para elementos de acordeón (FAQ).
// Recibe props: title (título de la pregunta), children (contenido de la respuesta).
// Permite expandir/colapsar la respuesta con clic.
import React, { useState } from 'react';

function AccordionItem({ title, children }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="accordion-item">
      <button
        className={`accordion-header ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <span>{title}</span>
        <span className="icon" aria-hidden="true">{isOpen ? '▲' : '▼'}</span>
      </button>
      {isOpen && (
        <div className="accordion-body" role="region">
          {children}
        </div>
      )}
    </div>
  );
}

export default AccordionItem;
