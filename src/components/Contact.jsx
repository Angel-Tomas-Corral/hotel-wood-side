import whast from '../../assets/whast.png';
import ig from '../../assets/ig.png';
import face from '../../assets/face.png';

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.querySelector('input[type="text"]').value;
    const email = form.querySelector('input[type="email"]').value;
    const phone = form.querySelector('input[type="tel"]').value;
    const message = form.querySelector('textarea').value;

    const subject = encodeURIComponent(`Contacto Web Wood Side - ${name}`);
    const body = encodeURIComponent(
      `Nombre: ${name}\nEmail: ${email}\nTeléfono: ${phone}\n\nMensaje:\n${message}`
    );

    window.location.href = `mailto:angelt.corral@gmail.com?subject=${subject}&body=${body}`;
    alert('Se abrirá tu correo para enviar el mensaje.');
  };

  return (
    <section className="section contact-section" id="contacto">
      <div className="section-content">
        <h2>CONTÁCTANOS</h2>
        <div className="section-divider"></div>
        <p>
          ¿Interesado en nuestros departamentos? Déjanos tus datos y un asesor 
          te contactará.
        </p>
        <form className="contact-form" onSubmit={handleSubmit}>
          <input type="text" placeholder="Nombre" required />
          <input type="email" placeholder="Email" required />
          <input type="tel" placeholder="Teléfono" />
          <textarea placeholder="Mensaje" rows="4" required></textarea>
          <button type="submit" className="btn-submit">Enviar Mensaje</button>
        </form>
        <div className="contact-social">
          <a href="#" className="social-link"><img src={face} alt="Facebook" /></a>
          <a href="https://www.instagram.com/angel999t/" target="_blank" rel="noopener noreferrer" className="social-link"><img src={ig} alt="Instagram" /></a>
          <a href="https://wa.me/5493513060928" target="_blank" rel="noopener noreferrer" className="social-link"><img src={whast} alt="WhatsApp" /></a>
        </div>
      </div>
    </section>
  );
}