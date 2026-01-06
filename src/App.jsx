import React, { useState } from 'react';
import RegistrationForm from './components/RegistrationForm';
import ConfirmationView from './components/ConfirmationView';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [step, setStep] = useState('form'); // 'form' or 'confirmation'
  const [userData, setUserData] = useState(null);

  const handleRegistration = (data) => {
    setUserData(data);
    setStep('confirmation');
  };

  const handleReset = () => {
    setStep('form');
    setUserData(null);
  };

  return (
    <div className="app-container" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <AnimatePresence mode="wait">
        {step === 'form' ? (
          <RegistrationForm key="form" onSubmit={handleRegistration} />
        ) : (
          <ConfirmationView key="confirmation" userData={userData} onReset={handleReset} />
        )}
      </AnimatePresence>

      <div style={{ position: 'fixed', bottom: '2rem', right: '2rem', zIndex: -1, opacity: 0.1 }}>
        <div style={{ width: '400px', height: '400px', background: 'var(--primary)', filter: 'blur(100px)', borderRadius: '50%' }}></div>
      </div>
      <div style={{ position: 'fixed', top: '-10rem', left: '-10rem', zIndex: -1, opacity: 0.1 }}>
        <div style={{ width: '500px', height: '500px', background: 'var(--secondary)', filter: 'blur(150px)', borderRadius: '50%' }}></div>
      </div>
    </div>
  );
}

export default App;
