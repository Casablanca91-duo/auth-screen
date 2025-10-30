const isValidEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

// Валидация пароля: минимум 6 символов, 1 цифра, 1 большая, 1 маленькая
const isValidPassword = (password) => {
  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/;
  return regex.test(password);
};

export const login = async (email, password) => {
  await new Promise(resolve => setTimeout(resolve, 800));

  if (!isValidEmail(email)) {
    throw new Error('Invalid email format');
  }

  if (!isValidPassword(password)) {
    throw new Error('Password must be at least 6 characters with uppercase, lowercase, and number');
  }

  return { success: true, token: 'mock-jwt-token' };
};

export const verifyCode = async (code) => {
  await new Promise(resolve => setTimeout(resolve, 600));

  if (code === '123456') {
    return { success: true };
  }
  throw new Error('Invalid code');
};

export const requestNewCode = async () => {
  await new Promise(resolve => setTimeout(resolve, 600));
  return { success: true };
};