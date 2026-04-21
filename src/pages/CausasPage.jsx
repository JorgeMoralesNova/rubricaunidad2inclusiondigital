// src/pages/CausasPage.jsx
// Página que explica las causas de la brecha digital en Colombia.
// Organizada por categorías: económicas, geográficas, educativas y políticas.
import React from 'react';
import InfoCard from '../components/InfoCard';

function CausasPage() {
  return (
    <div className="page-container">
      <h1>Causas de la Brecha Digital</h1>

      <section className="content-section">
        <h2>Factores que Generan la Exclusión Digital</h2>
        <p>
          La brecha digital no tiene una única causa. Es el resultado de múltiples factores interrelacionados que
          se refuerzan mutuamente, creando un ciclo de exclusión que afecta especialmente a los sectores más
          vulnerables de la sociedad colombiana. Comprender estas causas es el primer paso para diseñar soluciones
          efectivas y sostenibles que permitan una verdadera inclusión digital.
        </p>
      </section>

      <section className="content-section">
        <h2>Causas Económicas</h2>
        <ul className="styled-list">
          <li>
            <strong>Costos elevados de conectividad:</strong> El precio promedio de un plan de internet en Colombia
            representa más del 8% del ingreso de un hogar en estratos 1 y 2, superando el umbral de asequibilidad
            definido por la Alianza para la Internet Asequible (A4AI).
          </li>
          <li>
            <strong>Costo de dispositivos:</strong> Un computador básico puede costar el equivalente a 3 meses de
            salario mínimo, haciendo que su adquisición sea inalcanzable para la mayoría de hogares de bajos ingresos.
          </li>
          <li>
            <strong>Falta de inversión privada:</strong> Las empresas de telecomunicaciones no encuentran rentable
            desplegar infraestructura en zonas de baja densidad poblacional, dejando a comunidades enteras sin servicio.
          </li>
          <li>
            <strong>Pobreza multidimensional:</strong> La incapacidad de pagar no solo internet, sino también la
            electricidad estable necesaria para el funcionamiento de dispositivos digitales.
          </li>
        </ul>
      </section>

      <section className="content-section">
        <h2>Causas Geográficas</h2>
        <ul className="styled-list">
          <li>
            <strong>Zonas rurales dispersas:</strong> Colombia tiene más de 25.000 veredas sin cobertura de internet,
            muchas ubicadas en terrenos montañosos o selva tropical donde la instalación de infraestructura es extremadamente compleja.
          </li>
          <li>
            <strong>Dificultad de acceso:</strong> Comunidades en la Amazonía, el Pacífico y zonas de alta montaña
            carecen de vías de acceso que permitan el transporte de equipos de telecomunicaciones.
          </li>
          <li>
            <strong>Conflictos armados:</strong> La presencia de grupos armados en territorios rurales ha impedido
            el desarrollo de infraestructura de telecomunicaciones durante décadas.
          </li>
        </ul>
      </section>

      <section className="content-section">
        <h2>Causas Educativas</h2>
        <ul className="styled-list">
          <li>
            <strong>Analfabetismo digital:</strong> El 40% de la población colombiana mayor de 55 años no tiene
            competencias digitales básicas, limitando su capacidad para utilizar servicios en línea.
          </li>
          <li>
            <strong>Deficiente formación en TIC:</strong> Muchas escuelas rurales carecen de computadores y
            docentes capacitados en tecnología, perpetuando la brecha generacional.
          </li>
          <li>
            <strong>Contenido irrelevante:</strong> La mayor parte del contenido digital está en inglés o no
            refleja las realidades culturales de las comunidades indígenas y afrocolombianas.
          </li>
        </ul>
      </section>

      <section className="content-section">
        <h2>Causas Políticas e Institucionales</h2>
        <ul className="styled-list">
          <li>
            <strong>Falta de continuidad en políticas públicas:</strong> Los cambios de gobierno generan
            discontinuidad en los programas de inclusión digital, perdiendo avances logrados.
          </li>
          <li>
            <strong>Corrupción y desvío de recursos:</strong> Fondos destinados a conectividad rural han sido
            desviados o ejecutados de manera ineficiente en múltiples ocasiones.
          </li>
          <li>
            <strong>Regulación insuficiente:</strong> La falta de incentivos regulatorios fuertes para que
            los operadores amplíen cobertura en zonas no rentables.
          </li>
        </ul>
      </section>

      <div className="cards-grid">
        <InfoCard
          icon="💰"
          title="Economía"
          description="Los costos de internet y dispositivos superan la capacidad de pago de los hogares más pobres."
        />
        <InfoCard
          icon="🗺️"
          title="Geografía"
          description="El territorio colombiano presenta enormes desafíos para desplegar infraestructura de conectividad."
        />
        <InfoCard
          icon="🎓"
          title="Educación"
          description="La falta de formación digital reproduce la brecha generación tras generación."
        />
        <InfoCard
          icon="🏛️"
          title="Política"
          description="La ausencia de políticas sostenibles y regulación efectiva agrava la exclusión."
        />
      </div>
    </div>
  );
}

export default CausasPage;
