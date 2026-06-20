import { useState } from 'react';
import './Header.css';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="header-container">
        <a href="#inicio" className="logo">WOOD SIDE</a>
        
        <button 
          className={`menu-toggle ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`nav ${menuOpen ? 'open' : ''}`}>
          <a href="#nosotros" onClick={() => setMenuOpen(false)}>Nosotros</a>
          <a href="#departamentos" onClick={() => setMenuOpen(false)}>Departamentos</a>
          <a href="#amenidades" onClick={() => setMenuOpen(false)}>Amenidades</a>
          <a href="#contacto" className="btn-contact" onClick={() => setMenuOpen(false)}>Contáctanos</a>
        </nav>
      </div>
    </header>
  );
}