import carusel1 from '../../assets/carusel1.jpg';

export default function About() {
  return (
    <section className="about-section" id="nosotros">
      <div className="about-bg" style={{ backgroundImage: `url(${carusel1})` }}></div>
      <div className="about-overlay"></div>
      <div className="about-content">
        <h2>ACERCA DE NOSOTROS</h2>
        <div className="about-divider"></div>
        <p>
          Wood Side es un proyecto residencial exclusivo diseñado para ofrecer la mejor 
          experiencia de vida. Con más de 15 años de trayectoria en el sector inmobiliario, 
          creamos espacios que combinan diseño moderno, comodidad y ubicación privilegiada.
        </p>
        <div className="features">
          <div className="feature">
            <h3>Diseño Moderno</h3>
            <p>Espacios pensados para el confort y la funcionalidad</p>
          </div>
          <div className="feature">
            <h3>Ubicación Privilegiada</h3>
            <p>En la zona más exclusiva de la ciudad</p>
          </div>
          <div className="feature">
            <h3>Calidad Premium</h3>
            <p>Materiales de primera línea y terminaciones de lujo</p>
          </div>
          <div className="feature">
            <h3>Seguridad Total</h3>
            <p>Acceso controlado y vigilancia las 24 horas</p>
          </div>
        </div>
      </div>
    </section>
  );
}