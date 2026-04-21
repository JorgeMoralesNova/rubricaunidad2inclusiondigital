// src/pages/RecursosPage.jsx
// Página que presenta recursos de apoyo: programas gubernamentales,
// ONGs, iniciativas y herramientas para la inclusión digital.
import React from 'react';

function RecursosPage() {
  return (
    <div className="page-container">
      <h1>Recursos de Apoyo</h1>

      <section className="content-section">
        <h2>Programas e Iniciativas para la Inclusión Digital</h2>
        <p>
          Existen múltiples programas, organizaciones e iniciativas que trabajan activamente para reducir la
          brecha digital en Colombia. Estos recursos van desde políticas gubernamentales hasta proyectos de
          la sociedad civil que buscan llevar conectividad, formación y oportunidades a las comunidades más
          necesitadas. Conocerlos es el primer paso para aprovecharlos y fortalecer el ecosistema de inclusión
          digital en el país.
        </p>
      </section>

      <section className="content-section">
        <h2>Programas Gubernamentales</h2>

        <div className="recurso-link">
          <h4>Internet Para Todos (MinTIC)</h4>
          <p>
            Programa del Ministerio de Tecnologías de la Información y las Comunicaciones que busca llevar
            conectividad a las zonas rurales y marginadas de Colombia. A través de alianzas público-privadas,
            ha instalado más de 7.000 puntos de acceso en todo el territorio nacional, beneficiando a más
            de 2 millones de colombianos.
          </p>
        </div>

        <div className="recurso-link">
          <h4>Computadores para Educar</h4>
          <p>
            Iniciativa que entrega computadores reacondicionados a escuelas rurales y públicas del país.
            Desde su creación ha entregado más de 1.5 millones de equipos educativos, acompañados de
            capacitación docente en TIC y contenido educativo digital.
          </p>
        </div>

        <div className="recurso-link">
          <h4>Política Nacional de Ciberseguridad</h4>
          <p>
            Marco normativo que busca proteger a los ciudadanos en el entorno digital, promoviendo la
            navegación segura y la protección de datos personales, especialmente para poblaciones vulnerables.
          </p>
        </div>
      </section>

      <section className="content-section">
        <h2>Organizaciones y ONGs</h2>

        <div className="recurso-link">
          <h4>Fundación Karisma</h4>
          <p>
            Organización colombiana que promueve los derechos humanos en el entorno digital. Realiza
            investigación, incidencia política y formación en temas de privacidad, libertad de expresión
            e inclusión digital. Sus informes sobre brecha digital son referentes en la región.
          </p>
        </div>

        <div className="recurso-link">
          <h4>CeIBA - Centro de Innovación Brecha Digital América</h4>
          <p>
            Red latinoamericana que investiga y propone soluciones para la inclusión digital. Trabaja
            con gobiernos, universidades y comunidades para generar evidencia y políticas basadas en
            datos sobre la brecha digital en la región.
          </p>
        </div>

        <div className="recurso-link">
          <h4>WWF Colombia - Programa de Conectividad Sostenible</h4>
          <p>
            Iniciativa que busca llevar conectividad a comunidades rurales en zonas de conservación
            ambiental, utilizando energía solar y tecnologías de bajo impacto ambiental para no afectar
            los ecosistemas.
          </p>
        </div>
      </section>

      <section className="content-section">
        <h2>Herramientas y Plataformas Gratuitas</h2>

        <div className="recurso-link">
          <h4>Google Actívate</h4>
          <p>
            Plataforma gratuita de formación digital que ofrece cursos en marketing digital, desarrollo web,
          análisis de datos y emprendimiento. Los certificados son reconocidos por empleadores a nivel mundial.
          </p>
        </div>

        <div className="recurso-link">
          <h4>Microsoft Digital Literacy</h4>
          <p>
            Programa de alfabetización digital de Microsoft que enseña desde conceptos básicos de computación
            hasta seguridad en línea. Disponible en español y adaptado para poblaciones con poca experiencia
            tecnológica.
          </p>
        </div>

        <div className="recurso-link">
          <h4>Coursera para Colombia</h4>
          <p>
            Convenio entre el gobierno colombiano y Coursera que ofrece becas del 100% para cursos en línea
            de las mejores universidades del mundo. Más de 200.000 colombianos se han beneficiado de este
            programa de formación gratuita.
          </p>
        </div>
      </section>

      <div className="callout callout-success">
        <p>
          <strong>¿Conoces otro recurso?</strong> Si conoces iniciativas, programas u organizaciones que trabajen
          por la inclusión digital y no aparecen aquí, contáctanos a través de la sección de
          contacto para que podamos incluirlas y fortalecer este directorio.
        </p>
      </div>
    </div>
  );
}

export default RecursosPage;
