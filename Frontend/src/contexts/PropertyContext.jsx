import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { s } from 'framer-motion/client';
import { toast } from 'react-toastify';

const PropertyContext = createContext();

export const useProperty = () => {
  const context = useContext(PropertyContext);
  if (!context) {
    throw new Error('useProperty must be used within a PropertyProvider');
  }
  return context;
};

export const PropertyProvider = ({ children }) => {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const [properties, setProperties] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [singleProperty, setSingleProperty] = useState(null);
  const [filters, setFilters] = useState({
    type: '',
    minPrice: '',
    maxPrice: '',
    location: '',
    bedrooms: '',
    bathrooms: ''
  });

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
    getAllProperties();
  }, []);

  const getAllProperties = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/properties/`);
      const data = res.data?.data?.data;
      setProperties(data || []);

      // Load favorites from localStorage
      const savedFavorites = localStorage.getItem("favorites");
      if (savedFavorites) {
        setFavorites(JSON.parse(savedFavorites));
      }
    } catch (error) {
      console.error("Error fetching properties:", error);
    }
  }

  const addProperty = async (property) => {
    try {
      const res = await axios.post(`${API_BASE_URL}/properties/`, property);
      const success = res.data?.data || {};
      if (success) {
        getAllProperties();
        return { success: true };
      }
    p}
    catch (err) {
      return {
        success: false, error: err.response?.data?.message || 'Failed to add property'
      }
    }
  };

  const updateProperty = (id, updates) => {
    setProperties(prev =>
      prev.map(prop =>
        prop.id === id ? { ...prop, ...updates } : prop
      )
    );
  };

  const deleteProperty = async (id) => {
    try {
      const res = await axios.delete(`${API_BASE_URL}/properties/${id}`);
      const success = res.data?.data || {};
      if (success) {
        getAllProperties();
        toast.success('Property deleted successfully');
      }
    }
    catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete property');
    }
  };

  const incrementViews = (id) => {
    setProperties(prev =>
      prev.map(prop =>
        prop.id === id ? { ...prop, views: prop.views + 1 } : prop
      )
    );
  };

  const toggleFavorite = (propertyId) => {
    const newFavorites = favorites.includes(propertyId)
      ? favorites.filter(id => id !== propertyId)
      : [...favorites, propertyId];

    setFavorites(newFavorites);
    localStorage.setItem('favorites', JSON.stringify(newFavorites));
  };

  const getPropertyById = async (id) => {
    try {
      const res = await axios.get(`${API_BASE_URL}/properties/${id}`);
      const success = res.data?.data || {};
      if (success) {
        setSingleProperty(success);
        return { success: true };
      }
    } catch (err) {
      return {
        success: false, error: err.response?.data?.message || 'Failed to get property by ID'
      }
    }
  };

  const getFavoriteProperties = () => {
    return properties.filter(prop => favorites.includes(prop.id));
  };

  const getFilteredProperties = () => {
    return properties.filter(property => {
      // if (filters.type && property.type !== filters.type) return false;
      // if (filters.location && !property.location.toLowerCase().includes(filters.location.toLowerCase())) return false;
      // if (filters.minPrice && property.price < parseInt(filters.minPrice)) return false;
      // if (filters.maxPrice && property.price > parseInt(filters.maxPrice)) return false;
      // if (filters.bedrooms && property.bedrooms < parseInt(filters.bedrooms)) return false;
      // if (filters.bathrooms && property.bathrooms < parseInt(filters.bathrooms)) return false;
      return true;
    });
  };

  const value = {
    properties,
    favorites,
    filters,
    singleProperty,
    setFilters,
    addProperty,
    updateProperty,
    deleteProperty,
    incrementViews,
    toggleFavorite,
    getFavoriteProperties,
    getFilteredProperties,
    getPropertyById,
  };

  return <PropertyContext.Provider value={value}>{children}</PropertyContext.Provider>;
};