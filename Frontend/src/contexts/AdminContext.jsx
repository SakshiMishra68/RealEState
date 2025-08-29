import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';

const AdminContext = createContext();

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};

export const AdminProvider = ({ children }) => {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const { logout } = useAuth();
  const [bannerSettings, setBannerSettings] = useState({
    slides: [
      {
        id: 1,
        title: 'Find Your Dream Home',
        subtitle: 'Discover the perfect property from our extensive collection',
        backgroundImage: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1600',
        isActive: true
      },
      {
        id: 2,
        title: 'Luxury Properties Await',
        subtitle: 'Experience premium living with our exclusive property collection',
        backgroundImage: 'https://images.pexels.com/photos/1571463/pexels-photo-1571463.jpeg?auto=compress&cs=tinysrgb&w=1600',
        isActive: true
      },
      {
        id: 3,
        title: 'Investment Opportunities',
        subtitle: 'Build your wealth with strategic real estate investments',
        backgroundImage: 'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=1600',
        isActive: true
      }
    ],
    currentSlide: 0,
    autoPlay: true,
    interval: 5000
  });

  const [analytics, setAnalytics] = useState({
    totalProperties: 0,
    totalViews: 0,
    totalUsers: 156,
    monthlyRevenue: 45000
  });

  const [contacts, setContacts] = useState([]);

  // 🔹 Axios interceptor to catch 401 globally
  useEffect(() => {
    // Request: attach token
    const reqInterceptor = axios.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('token');
        if (token && token !== 'undefined') {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response: handle 401
    const resInterceptor = axios.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response && error.response.status === 401) {
          logout();
        }
        return Promise.reject(error);
      }
    );

    // Cleanup interceptors
    return () => {
      axios.interceptors.request.eject(reqInterceptor);
      axios.interceptors.response.eject(resInterceptor);
    };
  }, []);

  useEffect(() => {
    // Load banner settings from localStorage
    const savedBanner = localStorage.getItem('bannerSettings');
    if (savedBanner) {
      setBannerSettings(JSON.parse(savedBanner));
    }
  }, []);

  const updateBannerSettings = (settings) => {
    setBannerSettings(settings);
    localStorage.setItem('bannerSettings', JSON.stringify(settings));
  };

  const addContact = async (contact) => {
    try {
      const res = await axios.post(`${API_BASE_URL}/contacts/`, contact);
      const { success } = res.data;
      return { success };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to submit contact form'
      };
    }
  };

  const getContacts = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/contacts/`);
      const { contacts } = res.data?.data || [];
      setContacts(contacts);
      return { success: true, contacts };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to fetch contacts'
      };
    }
  };

  const updateContactList = async (status = "all") => {
    if (status === "all") {
      getContacts();
    } else {
      try {
        const res = await axios.get(`${API_BASE_URL}/contacts/status/${status}`);
        const contacts = res.data?.data || [];
        setContacts(contacts);
        return { success: true, contacts };
      } catch (err) {
        return {
          success: false,
          error: err.response?.data?.message || 'Failed to fetch contacts'
        };
      }
    }
    contacts.map(contact => contact.status = 'read');
  }

  const updateContactStatus = async (contactId, status, isSame = false) => {
    try {
      const res = await axios.patch(`${API_BASE_URL}/contacts/updateStatus/${contactId}`, { status });
      const { success } = res.data;
      if (success) {
        setContacts(prevContacts => prevContacts.map(contact =>
          contact.id === contactId ? { ...contact, status } : contact
        ));
      }
      if (!isSame)
        getContacts();
      else
        updateContactList(status);
    } catch (err) {
      console.error("Error updating contact status:", err);
    }
  };

  const updateAnalytics = (properties) => {
    const totalViews = properties.reduce((sum, prop) => sum + prop.views, 0);
    setAnalytics(prev => ({
      ...prev,
      totalProperties: properties.length,
      totalViews
    }));
  };

  const value = {
    bannerSettings,
    analytics,
    contacts,
    updateBannerSettings,
    updateAnalytics,
    addContact,
    updateContactStatus,
    getContacts,
    updateContactList
  };

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
};