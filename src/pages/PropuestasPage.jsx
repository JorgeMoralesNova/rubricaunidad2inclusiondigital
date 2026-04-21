// src/pages/PropuestasPage.jsx
// Página que presenta propuestas de solución para cerrar la brecha digital
// en Colombia, organizadas por categorías.
import React from 'react';

function PropuestasPage() {
  return (
    <div className="page-container">
      <h1>Propuestas de Solución</h1>

      <section className="content-section">
        <h2>Estrategias para Cerrar la Brecha Digital</h2>
        <p>
          La inclusión digital no se logra con una sola acción, sino con un conjunto coordinado de estrategias
          que aborden las múltiples dimensiones de la brecha. Las propuestas que presentamos a continuación son
          viables, basadas en evidencia y adaptadas al contexto colombiano. Cada una aborda una dimensión
          específica del problema pero reconoce que solo su implementación integral podrá generar un cambio
          transformador y sostenible en el tiempo.
        </p>
      </section>

      <section className="content-section">
        <h2>Propuestas de Infraestructura</h2>

        <div className="propuesta-card">
          <h3>Red Nacional de Conectividad Rural</h3>
          <p>
            Crear una red de telecomunicaciones de propiedad estatal que utilice tecnologías como satélites de
            baja órbita, torres comunitarias y redes mesh para llevar internet a las zonas donde los operadores
            privados no encuentran rentabilidad. Este modelo se basa en experiencias exitosas de México y Brasil,
            donde las redes comunitarias han logrado conectar a miles de personas. La inversión estimada es de
            2 billones de pesos en 5 años, financiados con recursos del Fondo Único de TIC.
          </p>
        </div>

        <div className="propuesta-card">
          <h3>Puntos Digitales Comunitarios</h3>
          <p>
            Implementar centros de acceso digital en cada municipio del país, equipados con computadores,
            impresoras y conexión a internet de alta velocidad. Estos puntos funcionarían como espacios de
            formación, trámites y emprendimiento digital, atendidos por gestores tecnológicos comunitarios
            capacitados. Cada punto atendería en promedio a 500 personas mensualmente.
          </p>
        </div>
      </section>

      <section className="content-section">
        <h2>Propuestas Educativas</h2>

        <div className="propuesta-card">
          <h3>Alfabetización Digital Masiva</h3>
          <p>
            Diseñar e implementar un programa nacional de alfabetización digital con currículos diferenciados
            para adultos mayores, comunidades indígenas, población rural y personas con discapacidad. El programa
            debe ser impartido por formadores comunitarios que hablen la lengua y comprendan la cultura local.
            La meta es capacitar a 5 millones de colombianos en competencias digitales básicas en 3 años.
          </p>
        </div>

        <div className="propuesta-card">
          <h3>Tecnología en Cada Escuela</h3>
          <p>
            Garantizar que cada escuela pública del país cuente con al menos un laboratorio de computadores
            con internet, un docente de tecnología capacitado y contenido educativo digital en español y
            lenguas nativas. Este programa debe incluir mantenimiento continuo y actualización de equipos
            cada 4 años.
          </p>
        </div>
      </section>

      <section className="content-section">
        <h2>Propuestas Normativas</h2>

        <div className="propuesta-card">
          <h3>Internet como Derecho Fundamental</h3>
          <p>
            Elevar el acceso a internet de servicio público esencial a derecho fundamental en la Constitución
            Política, lo que obligaría al Estado a garantizar su provisión universal. Esta reforma constitucional
            crearía mecanismos de exigibilidad judicial para que los ciudadanos puedan demandar al Estado por
            la falta de conectividad.
          </p>
        </div>

        <div className="propuesta-card">
          <h3>Incentivos Tributarios para Conectividad Rural</h3>
          <p>
            Crear un régimen tributario especial que incentive a las empresas de telecomunicaciones a invertir
            en infraestructura rural. Las empresas que conecten veredas y corregimientos sin servicio recibirían
            exenciones del impuesto a la renta y acceso prioritario al espectro radioeléctrico.
          </p>
        </div>
      </section>

      <section className="content-section">
        <h2>Propuestas Comunitarias</h2>

        <div className="propuesta-card">
          <h3>Redes Comunitarias de Internet</h3>
          <p>
            Promover la creación de redes de telecomunicaciones administradas por las propias comunidades,
            con apoyo técnico y financiero del Estado. Este modelo, exitoso en Oaxaca (México) y en
            comunidades indígenas de Canadá, empodera a las comunidades como gestoras de su propia
            conectividad y genera empleo local.
          </p>
        </div>

        <div className="propuesta-card">
          <h3>Mentoría Digital Intergeneracional</h3>
          <p>
            Crear un programa donde jóvenes capacitados en tecnología acompañen a adultos mayores en el
            aprendizaje de herramientas digitales. Este modelo beneficia a ambas generaciones: los mayores
            adquieren competencias digitales, y los jóvenes desarrollan habilidades de enseñanza y liderazgo
            comunitario.
          </p>
        </div>
      </section>

      <div className="callout callout-info">
        <p>
          <strong>Tu voz importa:</strong> Estas propuestas son un punto de partida. La inclusión digital
          requiere del compromiso de todos los sectores de la sociedad. Si tienes ideas o experiencias que
          puedan contribuir, compártelas en la sección de contacto.
        </p>
      </div>
    </div>
  );
}

export default PropuestasPage;
