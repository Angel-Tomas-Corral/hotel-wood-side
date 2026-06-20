import imgFondo from '../../assets/apartamento-menu.jpg';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero" id="inicio" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${imgFondo})` }}>
      <div className="hero-content">
        <p className="hero-subtitle">BIENVENIDO A TU NUEVO HOGAR</p>
        <h1>APARTAMENTOS<br />WOOD SIDE</h1>
        <p className="hero-description">
          Departamentos modernos diseñados para quienes buscan comodidad, estilo y ubicación privilegiada.
        </p>
        <div className="hero-buttons">
          <a href="#departamentos" className="btn-primary">Ver Departamentos</a>
          <a href="#contacto" className="btn-outline">Contáctanos</a>
        </div>
      </div>
      <p className="hero-caption">DONDE TUS HISTORIAS ESTÁN POR COMENZAR</p>
    </section>
  );
}