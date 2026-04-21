// src/pages/FAQPage.jsx
// Página de Preguntas Frecuentes sobre inclusión digital.
// Utiliza el componente AccordionItem para mostrar respuestas expandibles.
import React from 'react';
import AccordionItem from '../components/AccordionItem';

function FAQPage() {
  return (
    <div className="page-container">
      <h1>Preguntas Frecuentes</h1>

      <section className="content-section">
        <h2>Resuelve tus Dudas sobre la Inclusión Digital</h2>
        <p>
          Aquí encontrarás respuestas a las preguntas más comunes sobre la brecha digital, la inclusión
          tecnológica y qué puedes hacer para contribuir a cerrar esta gaps. Si tu pregunta no aparece aquí,
          no dudes en escribirnos a través de la sección de contacto.
        </p>
      </section>

      <div className="accordion" role="list">
        <AccordionItem title="¿Qué es exactamente la brecha digital?">
          <p>
            La brecha digital es la diferencia que existe entre las personas, hogares y comunidades que tienen
            acceso a las tecnologías de la información y la comunicación (TIC) y aquellas que no lo tienen. No
            se refiere solo a la disponibilidad de internet o dispositivos, sino también a las habilidades
            necesarias para usarlos de manera significativa y la capacidad de aprovechar la tecnología para
            mejorar la calidad de vida.
          </p>
        </AccordionItem>

        <AccordionItem title="¿Cuántas personas no tienen internet en Colombia?">
          <p>
            Según datos del DANE y el Ministerio TIC actualizados a 2025, aproximadamente 14 millones de
            colombianos no tienen acceso a internet de calidad. La mayoría de estas personas residen en zonas
            rurales, donde la cobertura apenas alcanza el 29%, frente al 63% en áreas urbanas. Además, existen
            millones de colombianos que, aunque tienen acceso nominal a internet, no cuentan con la velocidad
            o estabilidad suficiente para un uso significativo.
          </p>
        </AccordionItem>

        <AccordionItem title="¿Por qué la inclusión digital es un derecho?">
          <p>
            La inclusión digital es un derecho porque en la sociedad actual, el acceso a la tecnología determina
            la capacidad de una persona para educarse, trabajar, acceder a servicios de salud, participar en la
            democracia y desarrollarse plenamente. La ONU ha reconocido que el acceso a internet es esencial para
            el ejercicio de otros derechos fundamentales como la educación, la libertad de expresión y la salud.
            En Colombia, la Ley 1978 de 2019 declaró el acceso a internet como servicio público esencial.
          </p>
        </AccordionItem>

        <AccordionItem title="¿Qué puede hacer un ciudadano común para ayudar?">
          <p>
            Existen muchas formas de contribuir a la inclusión digital desde la ciudadanía: puedes ayudar a un
            adulto mayor a aprender a usar su teléfono, donar dispositivos que ya no uses a programas de
            reciclaje tecnológico, ofrecer tu tiempo como voluntario en centros de acceso digital de tu
            comunidad, difundir información sobre programas de conectividad gratuita, y exigir a tus
            representantes políticos que prioricen la inversión en infraestructura digital rural.
          </p>
        </AccordionItem>

        <AccordionItem title="¿Qué diferencia hay entre brecha digital de primer y segundo nivel?">
          <p>
            La brecha digital de primer nivel se refiere a la diferencia en el acceso a infraestructura
            tecnológica (dispositivos y conectividad). La brecha de segundo nivel se refiere a las diferencias
            en las habilidades y usos que las personas hacen de la tecnología, incluso entre quienes tienen
            acceso. Por ejemplo, una persona que usa internet solo para redes sociales tiene un uso menos
            significativo que quien lo usa para educación, emprendimiento o servicios gubernamentales.
          </p>
        </AccordionItem>

        <AccordionItem title="¿Cómo afecta la brecha digital a los jóvenes?">
          <p>
            Los jóvenes sin acceso digital enfrentan desventajas significativas en su formación académica y su
            inserción laboral. No pueden acceder a plataformas educativas, cursos en línea, herramientas de
            colaboración ni bolsas de empleo digitales. Esto perpetúa el ciclo de pobreza, ya que las
            oportunidades de bienestar económico están cada vez más ligadas a las competencias digitales.
            En Colombia, el 25% de los jóvenes rurales no tienen acceso regular a internet.
          </p>
        </AccordionItem>

        <AccordionItem title="¿Existen experiencias exitosas de inclusión digital?">
          <p>
            Sí, hay varias experiencias exitosas. En Colombia, el programa "Computadores para Educar" ha
            entregado más de 1.5 millones de equipos a escuelas públicas. A nivel internacional, Uruguay con
            su Plan Ceibal logró dar un computador a cada niño de escuela pública. En México, las redes
            comunitarias de Oaxaca han conectado a más de 70 comunidades indígenas. Costa Rica logró una
            cobertura del 90% con una combinación de inversión pública y regulación pro-competencia.
          </p>
        </AccordionItem>

        <AccordionItem title="¿Qué es la accesibilidad digital y por qué importa?">
          <p>
            La accesibilidad digital es la práctica de diseñar sitios web, aplicaciones y contenidos digitales
            para que puedan ser utilizados por todas las personas, incluyendo aquellas con discapacidades
            visuales, auditivas, motoras o cognitivas. Importa porque más de 3 millones de colombianos con
            discapacidad encuentran que la tecnología los excluye en lugar de incluirlos. Los estándares WCAG
            (Web Content Accessibility Guidelines) definen las pautas que todo contenido digital debería cumplir.
          </p>
        </AccordionItem>
      </div>
    </div>
  );
}

export default FAQPage;
