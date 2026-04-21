// src/pages/DescripcionPage.jsx
// Página de descripción general de la inclusión digital.
// Explica el concepto, su importancia y el contexto colombiano.
import React from 'react';
import InfoCard from '../components/InfoCard';

function DescripcionPage() {
  return (
    <div className="page-container">
      <h1>Descripción General: Inclusión Digital</h1>

      <section className="content-section">
        <h2>¿Qué es la Inclusión Digital?</h2>
        <p>
          La inclusión digital se refiere al proceso que garantiza que todas las personas, independientemente de su
          condición socioeconómica, ubicación geográfica, edad, género o capacidad, puedan acceder y utilizar de manera
          significativa las tecnologías de la información y la comunicación (TIC). No se trata únicamente de tener un
          dispositivo o conexión a internet, sino de poseer las habilidades, conocimientos y oportunidades necesarias
          para participar activamente en la sociedad digital.
        </p>
        <p>
          Según la Unión Internacional de Telecomunicaciones (UIT), la inclusión digital abarca tres dimensiones
          fundamentales: el acceso a la infraestructura tecnológica, la alfabetización digital que permite el uso
          efectivo de las herramientas, y la participación activa en los beneficios que ofrece el ecosistema digital.
          Cuando alguna de estas dimensiones falla, se produce lo que conocemos como brecha digital.
        </p>
      </section>

      <section className="content-section">
        <h2>¿Por qué es Importante?</h2>
        <p>
          En la era digital, la exclusión tecnológica equivale a la exclusión social. Quienes no tienen acceso a
          internet y a dispositivos digitales quedan marginados de servicios esenciales como la educación en línea,
          la telemedicina, los trámites gubernamentales digitales, las oportunidades de empleo remoto y la participación
          cívica. La inclusión digital es, por tanto, un derecho fundamental que determina la capacidad de las personas
          para desarrollarse plenamente en la sociedad contemporánea.
        </p>
        <p>
          La Organización de las Naciones Unidas reconoció en 2024 que el acceso a internet es un derecho humano básico,
          y que los Estados tienen la obligación de garantizar que nadie quede desconectado por razones económicas o
          geográficas. En Colombia, la Ley 1978 de 2019 estableció el acceso a internet como un servicio público esencial,
          sin embargo, la brecha persiste y afecta desproporcionadamente a los sectores más vulnerables.
        </p>
      </section>

      <section className="content-section">
        <h2>Las Tres Dimensiones de la Brecha Digital</h2>
        <div className="cards-grid">
          <InfoCard
            icon="🌐"
            title="Brecha de Acceso"
            description="Falta de infraestructura de conectividad, dispositivos y servicios de internet asequibles. Afecta especialmente a zonas rurales y comunidades marginadas donde no llegan las redes de telecomunicaciones."
          />
          <InfoCard
            icon="🧠"
            title="Brecha de Habilidades"
            description="Carencia de competencias digitales para utilizar la tecnología de manera efectiva. Incluye desde el uso básico de dispositivos hasta habilidades avanzadas como programación y pensamiento computacional."
          />
          <InfoCard
            icon="🎯"
            title="Brecha de Uso Significativo"
            description="Incapacidad de aprovechar la tecnología para mejorar la calidad de vida. Aunque se tenga acceso y habilidades, factores como la calidad del contenido, la confianza y la relevancia cultural limitan el uso efectivo."
          />
        </div>
      </section>

      <div className="callout callout-info">
        <p>
          <strong>Contexto colombiano:</strong> Colombia ha avanzado significativamente en conectividad con programas
          como "Internet Para Todos", pero aún enfrenta desafíos enormes. Según el Ministerio TIC, más de 12 millones
          de colombianos no tienen acceso a internet de calidad, y la mayoría reside en zonas rurales dispersas donde
          la instalación de fibra óptica es económicamente inviable para los operadores privados.
        </p>
      </div>
    </div>
  );
}

export default DescripcionPage;
