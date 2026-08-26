import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged 
} from 'firebase/auth';
import { auth } from '../firebase';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Since we don't have real Firebase config yet, we will add a mock login option for UI testing
  const [isMockLoggedIn, setIsMockLoggedIn] = useState(false);

  function signup(email, password) {
    return createUserWithEmailAndPassword(auth, email, password);
  }

  function login(email, password) {
    if (auth.app.options.apiKey === "YOUR_API_KEY") {
      // Mock login if config isn't set up yet
      setIsMockLoggedIn(true);
      setCurrentUser({ email: email, uid: 'mock-uid-123' });
      return Promise.resolve({ user: { email, uid: 'mock-uid-123' }});
    }
    return signInWithEmailAndPassword(auth, email, password);
  }

  function logout() {
    if (isMockLoggedIn) {
      setIsMockLoggedIn(false);
      setCurrentUser(null);
      return Promise.resolve();
    }
    return signOut(auth);
  }

  useEffect(() => {
    // If we're mocking, don't use real auth state listener
    if (auth.app.options.apiKey === "YOUR_API_KEY") {
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, user => {
      setCurrentUser(user);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    login,
    signup,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
