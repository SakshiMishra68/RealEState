import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Home, DollarSign } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useProperty } from '../../contexts/PropertyContext';

const SearchSection = () => {
  const navigate = useNavigate();
  const { setFilters } = useProperty();
  const [searchParams, setSearchParams] = useState({
    location: '',
    type: '',
    minPrice: '',
    maxPrice: ''
  });

  const handleSearch = (e) => {
    e.preventDefault();
    setFilters(searchParams);
    navigate('/properties');
  };

  const propertyTypes = [
    { value: '', label: 'All Types' },
    { value: 'house', label: 'House' },
    { value: 'apartment', label: 'Apartment' },
    { value: 'villa', label: 'Villa' },
    { value: 'condo', label: 'Condo' }
  ];

  const priceRanges = [
    { value: '', label: 'Any Price' },
    { value: '0-500000', label: 'Under ₹500K' },
    { value: '500000-1000000', label: '₹500K - ₹1M' },
    { value: '1000000-2000000', label: '₹1M - ₹2M' },
    { value: '2000000-999999999', label: 'Over ₹2M' }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Find Your Perfect Property
          </h2>
          <p className="text-xl text-gray-600">
            Search through thousands of properties to find your dream home
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-white rounded-lg shadow-xl p-6 md:p-8"
        >
          <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Location */}
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Location"
                value={searchParams.location}
                onChange={(e) => setSearchParams({ ...searchParams, location: e.target.value })}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Property Type */}
            <div className="relative">
              <Home className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <select
                value={searchParams.type}
                onChange={(e) => setSearchParams({ ...searchParams, type: e.target.value })}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
              >
                {propertyTypes.map(type => (
                  <option key={type.value} value={type.value}>{type.label}</option>
                ))}
              </select>
            </div>

            {/* Price Range */}
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <select
                onChange={(e) => {
                  const [minPrice, maxPrice] = e.target.value.split('-');
                  setSearchParams({ 
                    ...searchParams, 
                    minPrice: minPrice || '', 
                    maxPrice: maxPrice || '' 
                  });
                }}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
              >
                {priceRanges.map(range => (
                  <option key={range.value} value={range.value}>{range.label}</option>
                ))}
              </select>
            </div>

            {/* Search Button */}
            <button
              type="submit"
              className="flex items-center justify-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Search className="mr-2 h-5 w-5" />
              Search
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default SearchSection;