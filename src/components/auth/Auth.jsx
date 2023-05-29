import React, { useState } from 'react';
import Login from './LoginPage/Login';
import Registration from './RegistrationPage/Registration';

const Auth = () => {
  const [step, setStep] = useState('login');
  return (
    <>
      {step === 'login' && <Login setStep={setStep} />}
      {step === 'registration' && <Registration setStep={setStep} />}
    </>
  );
};

export default Auth;
