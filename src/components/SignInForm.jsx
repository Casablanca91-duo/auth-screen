import React, { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { login } from '../api/authApi';

const SignInForm = ({ onSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const { mutate, isLoading, error } = useMutation({
    mutationFn: () => login(email, password),
    onSuccess: (data) => {
      onSuccess(data.token);
    },
  });

  const isValid = email && password;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isValid) {
      mutate();
    }
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-md">
      <div className="text-center mb-6">
        <img src="/images/logo.png" alt="Company Logo" className="w-15 h-6 mx-auto mb-4" />
        <h1 className="text-xl font-semibold text-gray-800">Sign in to your account to continue</h1>
        <p className="text-xs text-gray-500 mt-1">Sign In 1 step</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            placeholder="Email"
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            placeholder="Password"
          />
        </div>

        {error && <p className="text-red-500 text-sm mb-4">{error.message}</p>}

        <button
          type="submit"
          disabled={!isValid || isLoading}
          className={`w-full py-2 px-4 rounded-md text-white font-medium ${
            isValid && !isLoading
              ? 'bg-blue-600 hover:bg-blue-700'
              : 'bg-gray-400 cursor-not-allowed'
          }`}
        >
          {isLoading ? 'Loading...' : 'Log in'}
        </button>
      </form>
    </div>
  );
};

export default SignInForm;