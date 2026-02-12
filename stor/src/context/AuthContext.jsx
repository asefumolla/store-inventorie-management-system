import React, { createContext, useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { dummyUsers } from '../data/dummyData';
import toast from 'react-hot-toast';

const AuthContext = createContext({});

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('user');
      if (savedUser) {
        return JSON.parse(savedUser);
      }
    } catch (error) {
      console.error('Error loading user from localStorage:', error);
    }
    return null;
  });
  
  const [loading, setLoading] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return !!localStorage.getItem('user');
  });

  // REGISTER FUNCTION
  const register = async (userData) => {
    setLoading(true);
    try {
      // Check if user already exists
      const existingUser = dummyUsers.find(u => u.email === userData.email);
      if (existingUser) {
        throw new Error('User already exists with this email');
      }

      // Create new user
      const newUser = {
        id: `user-${Date.now()}`,
        name: userData.name,
        email: userData.email,
        phone: userData.phone || '',
        role: 'store_staff',
        createdAt: new Date().toISOString(),
        password: userData.password
      };

      // Add to dummy users array
      dummyUsers.push(newUser);
      
      console.log('New user registered:', newUser);
      toast.success('Registration successful! Please login.');
      navigate('/login');
      return { success: true, data: newUser };
    } catch (error) {
      toast.error(error.message);
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const login = async (credentials) => {
    setLoading(true);
    try {
      let foundUser = null;

      if (credentials.email) {
        foundUser = dummyUsers.find(u => 
          u.email === credentials.email && u.password === credentials.password
        );
      } else if (credentials.phone) {
        foundUser = dummyUsers.find(u => 
          u.phone === credentials.phone && u.password === credentials.password
        );
      }

      if (!foundUser) {
        throw new Error('Invalid credentials');
      }

      const { password, ...userWithoutPassword } = foundUser;
      setUser(userWithoutPassword);
      setIsAuthenticated(true);
      localStorage.setItem('user', JSON.stringify(userWithoutPassword));
      
      toast.success('Login successful!');
      navigate('/dashboard');
      return { success: true, user: userWithoutPassword };
    } catch (error) {
      toast.error(error.message);
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('user');
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const checkAuth = () => {
    return isAuthenticated;
  };

  // ✅ IMPORTANT: Make sure ALL functions are included in the value object
  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated,
        register,  // ✅ MUST include this!
        login,     // ✅ MUST include this!
        logout,    // ✅ MUST include this!
        checkAuth  // ✅ MUST include this!
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};