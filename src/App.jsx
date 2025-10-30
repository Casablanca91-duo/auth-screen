import React, { useState } from 'react';
import { QueryProvider } from './providers/QueryProvider';
import SignInForm from './components/SignInForm';
import TwoFactorAuth from './components/TwoFactorAuth';

function App() {
  const [step, setStep] = useState(1); // 1 — логин, 2 — 2FA
  const [token, setToken] = useState(null);

  return (
    <QueryProvider>
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {step === 1 && (
            <SignInForm
              onSuccess={(token) => {
                setToken(token);
                setStep(2);
              }}
            />
          )}
          {step === 2 && <TwoFactorAuth token={token} />}
        </div>
      </div>
    </QueryProvider>
  );
}

export default App;