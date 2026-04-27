// AuthContext.js
import { createContext, useContext, useState } from 'react';
import { login, register } from '../api/api.js';

export const AuthContext = createContext();

// Custom hook for easy access
export function useAuth() {
  return useContext(AuthContext);
}

export function AuthContextProvider({ children }) {
  const [error, setError] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('authToken') || null);

  // Sign in function
  const signIn = async (email, password) => {
    try {
      const response = await login({ email, password });
      const authToken = response.data;

      if (!authToken) {
        throw new Error('No token received from server');
      }

      // Save token in state and localStorage
      setToken(authToken);
      localStorage.setItem('authToken', authToken);
      setError(null);
      return true;
    } catch (err) {
      setError(err?.response?.data?.message || 'Login failed');
      return false;
    }
  };

  // Sign up function
  const signUp = async (email, password) => {
    try {
      const response = await register({ email, password });
      const authToken = response.data;

      if(!authToken) {
        throw new Error('No token received from server');
      }
      setToken(authToken);
      localStorage.setItem('authToken', authToken);
      setError(null);
      return true;
    } catch (err) {
      setError(err?.response?.data?.message || 'Registration failed');
      return false;
    }
  };

  // Sign out function
  const signOut = (callback) => {
    setToken(null);
    localStorage.removeItem('authToken');
    if (callback) callback();
  };

  return (
    <AuthContext.Provider value={{ token, error, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}
