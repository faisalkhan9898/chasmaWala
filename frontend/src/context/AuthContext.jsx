import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';
import Swal from 'sweetalert2';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('cw_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user?.token) {
      // Sync fresh profile in background
      api.get('/auth/profile')
        .then((res) => {
          const updated = { ...user, ...res.data };
          setUser(updated);
          localStorage.setItem('cw_user', JSON.stringify(updated));
        })
        .catch(() => {
          // Token may be expired
        });
    }
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const res = await api.post('/auth/login', { email, password });
      setUser(res.data);
      localStorage.setItem('cw_user', JSON.stringify(res.data));
      Swal.fire({
        icon: 'success',
        title: `Welcome back, ${res.data.name}!`,
        text: 'You are now signed into ChashmaWala.',
        timer: 2000,
        showConfirmButton: false,
        toast: true,
        position: 'top-end'
      });
      return { success: true, user: res.data };
    } catch (err) {
      const message = err.response?.data?.message || 'Login failed. Please check your credentials.';
      Swal.fire({
        icon: 'error',
        title: 'Authentication Error',
        text: message
      });
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  };

  const register = async (name, email, password, phone) => {
    setLoading(true);
    try {
      const res = await api.post('/auth/register', { name, email, password, phone });
      setUser(res.data);
      localStorage.setItem('cw_user', JSON.stringify(res.data));
      Swal.fire({
        icon: 'success',
        title: `Welcome to ChashmaWala!`,
        text: 'Your account has been created successfully.',
        timer: 2500,
        showConfirmButton: false,
        toast: true,
        position: 'top-end'
      });
      return { success: true, user: res.data };
    } catch (err) {
      const message = err.response?.data?.message || 'Registration failed.';
      Swal.fire({
        icon: 'error',
        title: 'Registration Error',
        text: message
      });
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('cw_user');
    Swal.fire({
      icon: 'info',
      title: 'Logged Out',
      text: 'You have been signed out safely.',
      timer: 1800,
      showConfirmButton: false,
      toast: true,
      position: 'top-end'
    });
  };

  const updateProfile = async (formData) => {
    try {
      const res = await api.put('/auth/profile', formData);
      const updated = { ...user, ...res.data };
      setUser(updated);
      localStorage.setItem('cw_user', JSON.stringify(updated));
      Swal.fire({
        icon: 'success',
        title: 'Profile Updated',
        text: 'Your account details have been saved.',
        timer: 1800,
        showConfirmButton: false,
        toast: true,
        position: 'top-end'
      });
      return { success: true };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || 'Update failed' };
    }
  };

  const addAddress = async (addressData) => {
    try {
      const res = await api.post('/auth/address', addressData);
      const updated = { ...user, addresses: res.data };
      setUser(updated);
      localStorage.setItem('cw_user', JSON.stringify(updated));
      return { success: true, addresses: res.data };
    } catch (err) {
      return { success: false, message: err.response?.data?.message };
    }
  };

  const deleteAddress = async (addressId) => {
    try {
      const res = await api.delete(`/auth/address/${addressId}`);
      const updated = { ...user, addresses: res.data };
      setUser(updated);
      localStorage.setItem('cw_user', JSON.stringify(updated));
      return { success: true, addresses: res.data };
    } catch (err) {
      return { success: false };
    }
  };

  const savePrescription = async (prescriptionData) => {
    try {
      const res = await api.post('/auth/prescription', prescriptionData);
      const updated = { ...user, savedPrescriptions: res.data };
      setUser(updated);
      localStorage.setItem('cw_user', JSON.stringify(updated));
      return { success: true, savedPrescriptions: res.data };
    } catch (err) {
      return { success: false };
    }
  };

  const deletePrescription = async (id) => {
    try {
      const res = await api.delete(`/auth/prescription/${id}`);
      const updated = { ...user, savedPrescriptions: res.data };
      setUser(updated);
      localStorage.setItem('cw_user', JSON.stringify(updated));
      return { success: true };
    } catch (err) {
      return { success: false };
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        updateProfile,
        addAddress,
        deleteAddress,
        savePrescription,
        deletePrescription,
        isAdmin: user?.role === 'admin'
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
