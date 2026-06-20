import { useState } from 'react';
import deptoA from '../../assets/deptoA.jpg';
import deptoB from '../../assets/deptoB.jpg';
import deptoC from '../../assets/deptoC.jpg';
import deptoD from '../../assets/deptoD.jpg';
import deptoE from '../../assets/deptoE.jpg';
import deptoF from '../../assets/deptoF.jpg';
import deptoG from '../../assets/deptoG.jpg';
import deptoH from '../../assets/deptoH.jpg';
import deptoI from '../../assets/deptoI.jpg';

const departments = [
  { name: 'Tipo A', rooms: '2 Habitaciones', area: '85 m²', price: 'Desde $1,200/mes', image: deptoA, features: ['Sala', 'Cocina', 'Baño', 'Balcón'], badge: 'Disponible' },
  { name: 'Tipo B', rooms: '3 Habitaciones', area: '120 m²', price: 'Desde $1,800/mes', image: deptoB, features: ['Sala', 'Cocina', '2 Baños', 'Balcón', 'Terraza'], badge: 'Disponible' },
  { name: 'Tipo C', rooms: '1 Habitación', area: '55 m²', price: 'Desde $900/mes', image: deptoC, features: ['Sala-Cocina', 'Baño', 'Balcón'], badge: 'Nuevo' },
  { name: 'Tipo D', rooms: '2 Habitaciones', area: '95 m²', price: 'Desde $1,400/mes', image: deptoD, features: ['Sala', 'Cocina', 'Baño', 'Balcón', 'Vista ciudad'], badge: 'Disponible' },
  { name: 'Tipo E', rooms: '3 Habitaciones', area: '135 m²', price: 'Desde $2,100/mes', image: deptoE, features: ['Sala', 'Cocina', '2 Baños', 'Balcón', 'Terraza', 'Jardín'], badge: 'Nuevo' },
  { name: 'Tipo F', rooms: '1 Habitación', area: '60 m²', price: 'Desde $950/mes', image: deptoF, features: ['Sala-Cocina', 'Baño', 'Balcón', 'Closet'], badge: 'Disponible' },
  { name: 'Tipo G', rooms: '2 Habitaciones', area: '90 m²', price: 'Desde $1,300/mes', image: deptoG, features: ['Sala', 'Cocina', 'Baño', 'Balcón', 'Área de servicio'], badge: 'Disponible' },
  { name: 'Tipo H', rooms: '3 Habitaciones', area: '125 m²', price: 'Desde $1,900/mes', image: deptoH, features: ['Sala', 'Cocina', '2 Baños', 'Balcón', 'Estudio'], badge: 'Disponible' },
  { name: 'Tipo I', rooms: '2 Habitaciones', area: '100 m²', price: 'Desde $1,500/mes', image: deptoI, features: ['Sala', 'Cocina', '2 Baños', 'Balcón', 'Oficina'], badge: 'Nuevo' }
];

const icons = {
  'Sala': '◈',
  'Cocina': '◇',
  'Baño': '○',
  '2 Baños': '◉',
  'Balcón': '◐',
  'Terraza': '◇',
  'Sala-Cocina': '◈',
  'Vista ciudad': '◐',
  'Jardín': '❋',
  'Closet': '◻',
  'Área de servicio': '◈',
  'Estudio': '◈',
  'Oficina': '◇'
};

export default function Departments() {
  const [current, setCurrent] = useState(0);
  const itemsPerView = 3;
  const totalSlides = Math.ceil(departments.length / itemsPerView);

  const prev = () => {
    setCurrent((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  const next = () => {
    setCurrent((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  };

  const visibleDepts = departments.slice(current * itemsPerView, current * itemsPerView + itemsPerView);

  return (
    <section className="section dept-section" id="departamentos">
      <div className="section-content">
        <h2>DEPARTAMENTOS</h2>
        <div className="section-divider"></div>
        <p>Descubre tu nuevo hogar. Tenemos opciones para cada necesidad.</p>
        
        <div className="dept-carousel">
          <button className="dept-btn-nav prev" onClick={prev}>&#8249;</button>
          
          <div className="dept-track">
            {visibleDepts.map((dept, i) => (
              <div className="dept-card" key={i}>
                <div className="dept-img" style={{ backgroundImage: `url(${dept.image})` }}>
                  <span className={`dept-status ${dept.badge === 'Nuevo' ? 'new' : ''}`}>{dept.badge}</span>
                </div>
                <div className="dept-info">
                  <div className="dept-top">
                    <h3>{dept.name}</h3>
                    <span className="dept-badge">{dept.rooms}</span>
                  </div>
                  <div className="dept-size">{dept.area}</div>
                  <ul className="dept-list">
                    {dept.features.map((f, j) => (
                      <li key={j}>
                        <span className="dept-icon">{icons[f] || '•'}</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="dept-price">{dept.price}</div>
                  <a href="#contacto" className="dept-consult">Consultar</a>
                </div>
              </div>
            ))}
          </div>

          <button className="dept-btn-nav next" onClick={next}>&#8250;</button>
        </div>

        <div className="dept-dots">
          {Array.from({ length: totalSlides }).map((_, i) => (
            <span key={i} className={`dot ${i === current ? 'active' : ''}`} onClick={() => setCurrent(i)}></span>
          ))}
        </div>
      </div>
    </section>
  );
}