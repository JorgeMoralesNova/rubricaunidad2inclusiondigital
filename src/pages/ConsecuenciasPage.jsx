// src/pages/ConsecuenciasPage.jsx
// Página que detalla las consecuencias de la exclusión digital.
// Cubre impacto en educación, empleo, salud y participación ciudadana.
import React from 'react';
import InfoCard from '../components/InfoCard';

function ConsecuenciasPage() {
  return (
    <div className="page-container">
      <h1>Consecuencias de la Exclusión Digital</h1>

      <section className="content-section">
        <h2>Impacto en la Sociedad Colombiana</h2>
        <p>
          La exclusión digital no es solo la ausencia de tecnología; es la negación de oportunidades fundamentales
          que determinan la calidad de vida de las personas. Cada colombiano que no puede acceder a internet es un
          ciudadano que queda por fuera del desarrollo económico, social y cultural de su país. Las consecuencias se
          manifiestan en todos los ámbitos de la vida cotidiana y afectan de manera desproporcionada a quienes ya
          se encuentran en situación de vulnerabilidad.
        </p>
      </section>

      <section className="content-section">
        <h2>Impacto en la Educación</h2>
        <p>
          La pandemia de COVID-2025 evidenció con crudeza la brecha digital educativa. Mientras los estudiantes
          urbanos continuaron sus clases de forma virtual, más de 3 millones de estudiantes rurales quedaron sin
          educación formal durante meses. Las consecuencias a largo plazo incluyen mayor deserción escolar, rezago
          académico y una generación de jóvenes con menos oportunidades de desarrollo profesional.
        </p>
        <ul className="styled-list">
          <li>
            <strong>Deserción escolar:</strong> El 35% de los estudiantes rurales abandonaron temporal o
            definitivamente sus estudios durante la pandemia por falta de conectividad.
          </li>
          <li>
            <strong>Rezago académico:</strong> Los estudiantes sin acceso a plataformas educativas digitales
            alcanzan hasta 2 años de retraso respecto a sus pares conectados.
          </li>
          <li>
            <strong>Limitación de recursos:</strong> Sin internet, los docentes no pueden acceder a materiales
            actualizados, herramientas interactivas ni plataformas de aprendizaje colaborativo.
          </li>
        </ul>
      </section>

      <section className="content-section">
        <h2>Impacto en el Empleo</h2>
        <p>
          El mercado laboral se ha digitalizado aceleradamente. Más del 70% de las ofertas de empleo en Colombia
          se publican exclusivamente en plataformas digitales, y la mayoría de los procesos de selección requieren
          postulación en línea. Quienes no tienen acceso a internet o carecen de habilidades digitales quedan
          automáticamente excluidos de las oportunidades laborales formales.
        </p>
        <ul className="styled-list">
          <li>
            <strong>Exclusión del mercado formal:</strong> Los trabajadores no digitalizados se ven obligados a
            aceptar empleo informal con menores ingresos y sin prestaciones sociales.
          </li>
          <li>
            <strong>Pérdida de empleos por automatización:</strong> Sectores como la agricultura, el comercio
            y la manufactura requieren cada vez más competencias tecnológicas.
          </li>
          <li>
            <strong>Imposibilidad de teletrabajo:</strong> Sin conectividad, millones de colombianos no pueden
            acceder a oportunidades de trabajo remoto que podrían transformar sus ingresos.
          </li>
        </ul>
      </section>

      <section className="content-section">
        <h2>Impacto en la Salud</h2>
        <p>
          La telemedicina se ha convertido en una herramienta esencial para llevar servicios de salud a comunidades
          alejadas. Sin embargo, las zonas sin conectividad no pueden beneficiarse de consultas virtuales, historias
          clínicas electrónicas ni sistemas de alerta temprana. Esto resulta en diagnósticos tardíos, mayor
          mortalidad por enfermedades prevenibles y un sistema de salud que reproduce las desigualdades territoriales.
        </p>
      </section>

      <section className="content-section">
        <h2>Impacto en la Participación Ciudadana</h2>
        <p>
          La democracia se digitaliza: trámites, votaciones, consultas y participación se trasladan a plataformas
          en línea. Los ciudadanos sin acceso digital son invisibles para el Estado y pierden su capacidad de
          incidir en las decisiones que afectan sus vidas. La brecha digital es, en esencia, una brecha democrática
          que silencia las voces de quienes más necesitan ser escuchados.
        </p>
      </section>

      <div className="cards-grid">
        <InfoCard
          icon="📚"
          title="Educación"
          description="3 millones de estudiantes rurales quedaron sin educación durante la pandemia por falta de conectividad."
        />
        <InfoCard
          icon="💼"
          title="Empleo"
          description="El 70% de las ofertas laborales se publican solo en línea, excluyendo a los no conectados."
        />
        <InfoCard
          icon="🏥"
          title="Salud"
          description="Sin telemedicina, las comunidades rurales sufren diagnósticos tardíos y mayor mortalidad."
        />
        <InfoCard
          icon="🗳️"
          title="Democracia"
          description="La digitalización de trámites excluye a los ciudadanos sin acceso de la participación ciudadana."
        />
      </div>
    </div>
  );
}

export default ConsecuenciasPage;
