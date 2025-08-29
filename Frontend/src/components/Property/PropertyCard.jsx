import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MapPin, Bed, Bath, Square, Heart, Eye } from 'lucide-react';
import { useProperty } from '../../contexts/PropertyContext';
import { useAuth } from '../../contexts/AuthContext';

const PropertyCard = ({ property }) => {
  const { favorites, toggleFavorite } = useProperty();
  const { isAuthenticated } = useAuth();
  const isFavorite = favorites.includes(property.id);

  const formatPrice = (price) => {
    if (price >= 1000000) {
      return `₹${(price / 1000000).toFixed(1)}M`;
    } else if (price >= 1000) {
      return `₹${(price / 1000).toFixed(0)}K`;
    } else {
      return `₹${price}`;
    }
  };

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    if (isAuthenticated) {
      toggleFavorite(property.id);
    }
  };

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl"
    >
      <Link to={`/property/${property.id}`}>
        <div className="relative">
          <img
            src={property.images[0]?.imageUrl}
            alt={property.title}
            className="w-full h-64 object-cover"
          />
          <div className="absolute top-4 left-4">
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
              property.status === 'sale' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
            }`}>
              For {property.status === 'sale' ? 'Sale' : 'Rent'}
            </span>
          </div>
          <div className="absolute top-4 right-4 flex space-x-2">
            {property.featured && (
              <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-medium rounded">
                Featured
              </span>
            )}
            {isAuthenticated && (
              <button
                onClick={handleFavoriteClick}
                className={`p-2 rounded-full ${
                  isFavorite ? 'bg-red-100 text-red-600' : 'bg-white text-gray-600'
                } hover:bg-red-100 hover:text-red-600 transition-colors`}
              >
                <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
              </button>
            )}
          </div>
          <div className="absolute bottom-4 right-4 flex items-center space-x-1 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-sm">
            <Eye className="h-3 w-3" />
            <span>{property.views}</span>
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xl font-semibold text-gray-900 hover:text-blue-600">
              {property.title}
            </h3>
            <div className="text-2xl font-bold text-blue-600">
              {formatPrice(property.price)}
              {property.status === 'rent' && <span className="text-sm text-gray-500">/month</span>}
            </div>
          </div>

          <div className="flex items-center text-gray-600 mb-4">
            <MapPin className="h-4 w-4 mr-1" />
            <span className="text-sm">{property.location}</span>
          </div>

          <div className="flex items-center justify-between text-gray-600 mb-4">
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <Bed className="h-4 w-4 mr-1" />
                <span className="text-sm">{property.bedrooms} Beds</span>
              </div>
              <div className="flex items-center">
                <Bath className="h-4 w-4 mr-1" />
                <span className="text-sm">{property.bathrooms} Baths</span>
              </div>
              <div className="flex items-center">
                <Square className="h-4 w-4 mr-1" />
                <span className="text-sm">{property.area} sq ft</span>
              </div>
            </div>
          </div>

          <p className="text-gray-600 text-sm line-clamp-2 mb-4">
            {property.description}
          </p>

          <div className="flex items-center justify-between pt-4 border-t border-gray-200">
            <span className="text-sm text-gray-500">Agent: {property.agent}</span>
            <span className="text-sm font-medium text-blue-600 hover:text-blue-700">
              View Details →
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default PropertyCard;