import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Services from './components/Services';
import Process from './components/Process';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Calculator from './components/Calculator';

function App() {
  const [activeView, setActiveView] = useState('home');

  const showCalculator = () => setActiveView('calculator');
  const showHome = () => setActiveView('home');

  return (
    <div className="min-h-screen bg-white">
      <Header onCalculatorClick={showCalculator} onHomeClick={showHome} />
      
      {activeView === 'home' ? (
        <>
          <Hero onCalculatorClick={showCalculator} />
          <Features />
          <Services />
          <Process />
          <Contact />
          <Footer />
        </>
      ) : (
        <Calculator onBackClick={showHome} />
      )}
    </div>
  );
}

export default App;