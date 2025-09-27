import React, { useState } from 'react';
import LoginPage from './login';
import OtpScreen from './OtpScreen';
import MainApp from './App'; // Your previous App component with CSV logic

function AppWrapper() {
  const [step, setStep] = useState(1); // 1: login, 2: OTP, 3: main app

  if (step === 1) return <LoginPage onLogin={() => setStep(2)} />;
  if (step === 2) return <OtpScreen onVerify={() => setStep(3)} />;
  return <MainApp />;
}

export default AppWrapper;
