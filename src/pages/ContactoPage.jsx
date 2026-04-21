// src/pages/ContactoPage.jsx
// Página de contacto con formulario funcional.
// Permite a los usuarios enviar mensajes sobre la problemática o
// sugerir recursos e iniciativas.
import React, { useState } from 'react';

function ContactoPage() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    tema: '',
    mensaje: '',
  });

  const [enviado, setEnviado] = useState(false);

  // Manejador de cambios en los campos del formulario
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Manejador del envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulación de envío (en producción se conectaría a una API)
    console.log('Datos del formulario:', formData);
    setEnviado(true);
    setFormData({ nombre: '', email: '', tema: '', mensaje: '' });
    // Restablecer después de 5 segundos
    setTimeout(() => setEnviado(false), 5000);
  };

  return (
    <div className="page-container">
      <h1>Contacto</h1>

      <section className="content-section">
        <h2>¿Tienes algo que decir?</h2>
        <p>
          Si conoces una iniciativa de inclusión digital que deba ser incluida en este sitio, quieres
          reportar una situación de exclusión digital en tu comunidad, o simplemente deseas compartir
          tus ideas y propuestas, este es tu espacio. Cada mensaje nos ayuda a construir un mapa más
          completo de la problemática y sus posibles soluciones.
        </p>
      </section>

      {enviado && (
        <div className="callout callout-success" role="alert">
          <p>
            <strong>Mensaje enviado correctamente.</strong> Gracias por tu interés en la inclusión digital.
            Tu aporte es valioso para construir un país más conectado y equitativo.
          </p>
        </div>
      )}

      <form className="contact-form" onSubmit={handleSubmit} aria-label="Formulario de contacto">
        <div className="form-group">
          <label htmlFor="nombre">Nombre completo</label>
          <input
            type="text"
            id="nombre"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            placeholder="Ej: María González"
            required
            aria-required="true"
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Correo electrónico</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Ej: maria@ejemplo.com"
            required
            aria-required="true"
          />
        </div>

        <div className="form-group">
          <label htmlFor="tema">Tema del mensaje</label>
          <select
            id="tema"
            name="tema"
            value={formData.tema}
            onChange={handleChange}
            required
            aria-required="true"
          >
            <option value="">Selecciona un tema</option>
            <option value="recurso">Sugerir un recurso o iniciativa</option>
            <option value="reporte">Reportar exclusión digital</option>
            <option value="propuesta">Compartir una propuesta</option>
            <option value="voluntario">Quiero ser voluntario</option>
            <option value="otro">Otro tema</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="mensaje">Mensaje</label>
          <textarea
            id="mensaje"
            name="mensaje"
            value={formData.mensaje}
            onChange={handleChange}
            placeholder="Escribe tu mensaje aquí..."
            required
            aria-required="true"
          ></textarea>
        </div>

        <button type="submit" className="btn btn-primary">
          Enviar Mensaje
        </button>
      </form>

      <div className="callout callout-info" style={{ marginTop: '2rem' }}>
        <p>
          <strong>Nota:</strong> Este formulario es una simulación con fines educativos. En una aplicación
          de producción, los datos se enviarían a un servidor para su procesamiento y respuesta.
        </p>
      </div>
    </div>
  );
}

export default ContactoPage;
