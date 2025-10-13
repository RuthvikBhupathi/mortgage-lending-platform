import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Services from './components/Services';
import Process from './components/Process';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Calculator from './components/Calculator';
import ContactPage from './components/ContactPage';

function App() {
  const [activeView, setActiveView] = useState('home'); // 'home' | 'calculator' | 'contact'

  const handleCalculatorClick = () => {
    setActiveView('calculator');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleContactClick = () => {
    setActiveView('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleHomeClick = () => {
    setActiveView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="App">
      <Header 
        onCalculatorClick={handleCalculatorClick}
        onContactClick={handleContactClick}
        onHomeClick={handleHomeClick}
      />
      
      {activeView === 'home' && (
        <>
          <Hero onCalculatorClick={handleCalculatorClick} />
          <Features />
          <Services />
          <Process />
          <Contact onContactClick={handleContactClick} />
          <Footer />
        </>
      )}
      
      {activeView === 'calculator' && (
        <Calculator onBackClick={handleHomeClick} />
      )}

      {activeView === 'contact' && (
        <ContactPage onBackClick={handleHomeClick} />
      )}
    </div>
  );
}

export default App;