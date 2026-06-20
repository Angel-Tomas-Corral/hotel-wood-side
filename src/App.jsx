import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Departments from './components/Departments';
import Amenities from './components/Amenities';
import Contact from './components/Contact';
import Footer from './components/Footer';

import './components/About.css';
import './components/Departments.css';
import './components/Amenities.css';
import './components/Contact.css';
import './components/Footer.css';
import './components/Hero.css';

export default function App() {
  return (
    <>
      <Header />
      <Hero />
      <main>
        <About />
        <Departments />
        <Amenities />
        <Contact />
      </main>
      <Footer />
    </>
  );
}