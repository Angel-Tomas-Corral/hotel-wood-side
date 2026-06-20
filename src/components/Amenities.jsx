import { useState, useEffect, useRef } from 'react';

function useScrollAnimation() {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return [ref, isVisible];
}

export default function Amenities() {
  const [ref, isVisible] = useScrollAnimation();
  const amenitiesList = [
    { title: 'Gimnasio', desc: 'Equipado con maquinaria moderna' },
    { title: 'Piscina', desc: 'Área de descanso y refrigeración' },
    { title: 'Salón Social', desc: 'Espacio para eventos y reuniones' },
    { title: 'Seguridad 24/7', desc: 'Acceso controlado y vigilancia' },
    { title: 'Parque', desc: 'Áreas verdes y jardín' },
    { title: 'Estacionamiento', desc: 'Espacios cubiertos y seguros' },
    { title: 'Terraza', desc: 'Vistas panorámicas y lounge' },
    { title: 'Sala de Juegos', desc: 'Entretenimiento para toda la familia' },
    { title: 'Coworking', desc: 'Espacio de trabajo compartido' },
    { title: 'Lavandería', desc: 'Área de lavandería communal' },
  ];

  return (
    <section className="section amenities-section" id="amenidades" ref={ref}>
      <div className={`section-content ${isVisible ? 'animate-fade-in-up' : ''}`}>
        <h2>AMENIDADES</h2>
        <div className="section-divider"></div>
        <p>
          Disfruta de instalaciones de primer nivel diseñadas para tu comodidad 
          y entretenimiento.
        </p>
        <div className="amenities-grid">
          {amenitiesList.map((item, index) => (
            <div className="amenity-card" key={index}>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}