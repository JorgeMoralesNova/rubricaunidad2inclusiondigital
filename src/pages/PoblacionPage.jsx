// src/pages/PoblacionPage.jsx
// Página que identifica los grupos poblacionales más afectados
// por la exclusión digital en Colombia.
import React from 'react';
import InfoCard from '../components/InfoCard';

function PoblacionPage() {
  return (
    <div className="page-container">
      <h1>Población Afectada</h1>

      <section className="content-section">
        <h2>¿Quiénes Sufren la Exclusión Digital?</h2>
        <p>
          La brecha digital no afecta a todos por igual. Existen grupos poblacionales que, por sus condiciones
          socioeconómicas, geográficas o culturales, enfrentan barreras adicionales que profundizan su exclusión.
          Identificar estos grupos es fundamental para diseñar políticas focalizadas que aborden las necesidades
          específicas de cada comunidad y garanticen que nadie quede atrás en la transformación digital del país.
        </p>
      </section>

      <section className="content-section">
        <h2>Comunidades Rurales</h2>
        <p>
          Las comunidades rurales son las más afectadas por la brecha digital en Colombia. Según datos del
          Ministerio TIC, solo el 29% de la población rural tiene acceso a internet, frente al 63% en zonas
          urbanas. Esta desigualdad se agrava en veredas alejadas, donde la conectividad es prácticamente
          inexistente. Los campesinos, pescadores y productores agrícolas sin acceso digital no pueden
          comercializar sus productos en línea, acceder a información de precios ni conectarse con mercados
          más amplios.
        </p>
      </section>

      <section className="content-section">
        <h2>Población Indígena</h2>
        <p>
          Los pueblos indígenas enfrentan una doble exclusión: la geográfica, por habitar en territorios
          remotos, y la cultural, porque la mayor parte del contenido digital no está disponible en sus
          lenguas nativas ni respeta sus cosmovisiones. De los 115 pueblos indígenas reconocidos en Colombia,
          más del 80% tiene acceso limitado o nulo a internet. Esta exclusión amenaza la preservación de sus
          culturas y limita su capacidad de participación en las decisiones que afectan sus territorios.
        </p>
      </section>

      <section className="content-section">
        <h2>Adultos Mayores</h2>
        <p>
          El 40% de los colombianos mayores de 55 años carece de habilidades digitales básicas. La velocidad
          con la que evoluciona la tecnología genera una barrera de adaptación que muchos adultos mayores no
          pueden superar sin acompañamiento. Esto les impide realizar trámites bancarios, acceder a servicios
          de salud, comunicarse con sus familias y disfrutar de contenidos culturales en línea, generando
          aislamiento social y dependencia.
        </p>
      </section>

      <section className="content-section">
        <h2>Mujeres en Zonas Vulnerables</h2>
        <p>
          La brecha digital también tiene rostro de género. En Colombia, las mujeres de zonas rurales y
          marginales tienen un 10% menos de probabilidad de acceder a internet que los hombres en las mismas
          condiciones. Las responsabilidades de cuidado, las normas culturales y la menor participación en el
          mercado laboral formal limitan sus oportunidades de desarrollo digital.
        </p>
      </section>

      <section className="content-section">
        <h2>Personas con Discapacidad</h2>
        <p>
          Las personas con discapacidad enfrentan barreras de accesibilidad que van más allá de la conectividad.
          Las páginas web y aplicaciones que no cumplen con estándares de accesibilidad (WCAG) excluyen a
          personas con discapacidad visual, auditiva o motora. En Colombia, más de 3 millones de personas con
          discapacidad encuentran que la tecnología, en lugar de incluirlos, genera nuevas formas de exclusión.
        </p>
      </section>

      <div className="cards-grid">
        <InfoCard
          icon="🌾"
          title="Comunidades Rurales"
          description="Solo el 29% tiene acceso a internet. Campesinos y productores quedan fuera del comercio digital."
        />
        <InfoCard
          icon="🪶"
          title="Pueblos Indígenas"
          description="Más del 80% de los pueblos indígenas tiene acceso limitado o nulo. El contenido no refleja sus lenguas ni culturas."
        />
        <InfoCard
          icon="👴"
          title="Adultos Mayores"
          description="El 40% de mayores de 55 años carece de habilidades digitales básicas, generando aislamiento social."
        />
        <InfoCard
          icon="👩"
          title="Mujeres Vulnerables"
          description="Las mujeres rurales tienen 10% menos probabilidad de acceder a internet que los hombres en iguales condiciones."
        />
        <InfoCard
          icon="♿"
          title="Personas con Discapacidad"
          description="Más de 3 millones enfrentan barreras de accesibilidad digital por plataformas que no cumplen estándares WCAG."
        />
      </div>

      <div className="callout callout-warning">
        <p>
          <strong>Dato clave:</strong> La intersección de múltiples factores de vulnerabilidad (ser mujer, rural,
          indígena y mayor de 55 años) multiplica exponencialmente la probabilidad de exclusión digital. Una mujer
          wayúu de 60 años en La Guajira tiene un 90% menos de probabilidades de estar conectada que un hombre
          joven en Bogotá.
        </p>
      </div>
    </div>
  );
}

export default PoblacionPage;
