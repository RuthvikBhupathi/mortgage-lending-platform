import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Services from './components/Services';
import Process from './components/Process';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Calculator from './components/Calculator';
import ContactPage from './components/ContactPage'; // Your existing contact page
import ProcessGuide from './components/ProcessGuide';
import RequiredDocuments from './components/RequiredDocuments';
import CurrentRates from './components/CurrentRates';
import MortgageGlossary from './components/MortgageGlossary';
import FAQ from './components/FAQ';

function App() {
  const [activeView, setActiveView] = useState('home');

  const handleNavigate = (view) => {
    setActiveView(view);
    window.scrollTo(0, 0);
  };

  const handleBackToHome = () => {
    setActiveView('home');
    window.scrollTo(0, 0);
  };

  const handleCalculatorOpen = () => {
    setActiveView('calculator');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        onCalculatorClick={handleCalculatorOpen}
        onHomeClick={handleBackToHome}
        onNavigate={handleNavigate}
        activeView={activeView}
      />
      
      {/* HOME VIEW - Original homepage sections */}
      {activeView === 'home' && (
        <>
          <Hero onCalculatorClick={handleCalculatorOpen} />
          <Features />
          <Services />
          <Process />
          <Contact />
          <Footer />
        </>
      )}

      {/* CALCULATOR VIEW */}
      {activeView === 'calculator' && (
        <Calculator onBackClick={handleBackToHome} />
      )}

      {/* CONTACT PAGE - Your custom contact page */}
      {activeView === 'contact' && (
        <ContactPage onBackClick={handleBackToHome} />
      )}

      {/* RESOURCE PAGES */}
      {activeView === 'process-guide' && (
        <ProcessGuide onBackClick={handleBackToHome} />
      )}

      {activeView === 'documents' && (
        <RequiredDocuments onBackClick={handleBackToHome} />
      )}

      {activeView === 'current-rates' && (
        <CurrentRates 
          onBackClick={handleBackToHome}
          onCalculatorClick={handleCalculatorOpen}
        />
      )}

      {activeView === 'glossary' && (
        <MortgageGlossary 
        onBackClick={handleBackToHome}
        onContactClick={() => handleNavigate('contact')}
        />
      )}

      {activeView === 'faq' && (
        <FAQ 
          onBackClick={handleBackToHome}
          onCalculatorClick={handleCalculatorOpen}
          onContactClick={() => handleNavigate('contact')}
        />
      )}
    </div>
  );
}

export default App;