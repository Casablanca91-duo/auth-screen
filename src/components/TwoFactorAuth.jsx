import React, { useState, useEffect, useRef } from 'react';
import { useMutation } from '@tanstack/react-query';
import { verifyCode, requestNewCode } from '../api/authApi';

const TwoFactorAuth = () => {
  const [code, setCode] = useState(Array(6).fill(''));
  const [error, setError] = useState('');
  const [isExpired, setIsExpired] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30); // 30 секунд

  const inputRefs = useRef([]);

  const { mutate: verify, isLoading: isVerifying } = useMutation({
    mutationFn: () => verifyCode(code.join('')),
    onSuccess: () => {
      alert('Verification successful!');
    },
    onError: (err) => {
      setError(err.message);
    },
  });

  const { mutate: getNewCode, isLoading: isGettingNewCode } = useMutation({
    mutationFn: requestNewCode,
    onSuccess: () => {
      setIsExpired(false);
      setTimeLeft(30);
      setError('');
      setCode(Array(6).fill(''));
      inputRefs.current[0]?.focus();
    },
  });

  // Таймер
  useEffect(() => {
    let timer;
    if (!isExpired && timeLeft > 0) {
      timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    } else if (timeLeft === 0) {
      setIsExpired(true);
    }
    return () => clearTimeout(timer);
  }, [timeLeft, isExpired]);

  const handleCodeChange = (index, value) => {
    if (/^\d$/.test(value) || value === '') {
      const newCode = [...code];
      newCode[index] = value;
      setCode(newCode);

      if (value !== '' && index < 5) {
        inputRefs.current[index + 1]?.focus();
      }

      if (error) setError('');
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && code[index] === '' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = () => {
    if (code.every(digit => digit !== '')) {
      verify();
    }
  };

  const handleGetNewCode = () => {
    getNewCode();
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-md">
      <div className="text-center mb-6">
        <img src="/images/logo.png" alt="Company Logo" className="w-15 h-6 mx-auto mb-4" />
        <h1 className="text-xl font-semibold text-gray-800">Two-Factor Authentication</h1>
        <p className="text-xs text-gray-500 mt-1">Sign In 2 step</p>
      </div>

      <p className="text-center text-gray-600 mb-6">
        Enter the 6-digit code from the Google Authenticator app
      </p>

      <div className="flex justify-between mb-6">
        {code.map((digit, index) => (
          <input
            key={index}
            ref={(el) => (inputRefs.current[index] = el)}
            type="text"
            inputMode="numeric"
            maxLength="1"
            value={digit}
            onChange={(e) => handleCodeChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            className={`w-12 h-12 text-center text-lg border rounded-md ${
              error ? 'border-red-500' : 'border-gray-300'
            } focus:outline-none focus:ring-2 focus:ring-blue-500`}
          />
        ))}
      </div>

      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

      <div className="text-xs text-gray-500 mb-6">
        {isExpired ? (
          <p>Time expired</p>
        ) : (
          <p>Code expires in: <span className="font-semibold">{timeLeft}s</span></p>
        )}
      </div>

      {isExpired ? (
        <button
          onClick={handleGetNewCode}
          disabled={isGettingNewCode}
          className={`w-full py-2 px-4 rounded-md text-white font-medium ${
            isGettingNewCode
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {isGettingNewCode ? 'Loading...' : 'Get new'}
        </button>
      ) : (
        <button
          onClick={handleSubmit}
          disabled={code.some(digit => digit === '') || isVerifying}
          className={`w-full py-2 px-4 rounded-md text-white font-medium ${
            code.every(digit => digit !== '') && !isVerifying
              ? 'bg-blue-600 hover:bg-blue-700'
              : 'bg-gray-400 cursor-not-allowed'
          }`}
        >
          {isVerifying ? 'Verifying...' : 'Continue'}
        </button>
      )}
    </div>
  );
};

export default TwoFactorAuth;