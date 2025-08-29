import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, User, Settings, Eye, MapPin, Bell, CreditCard, History, BookOpen } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useProperty } from '../contexts/PropertyContext';
import PropertyCard from '../components/Property/PropertyCard';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const UserDashboard = () => {
  const { user, getProfile, update } = useAuth();
  const { getFavoriteProperties } = useProperty();
  const [activeTab, setActiveTab] = useState('favorites');
  const [isLoading, setIsLoading] = useState(true);
  const [userData, setUserData] = useState({
    id: user?.id || '',
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    location: user?.location || '',
    bio: user?.bio || '',
    dob: user?.dob || '',
    occupation: user?.occupation || ''
  })
  const navigate = useNavigate();
  const favoriteProperties = getFavoriteProperties();

  // If activeTab is 'profile', fetch user data and set the userData state
  useEffect(() => {
    const fetchProfile = async () => {
      if (activeTab === 'profile') {
        const res = await getProfile();
        if (res.success) {

        } else {
          setTimeout(() => {
            navigate('/login');
          });
        }
      }
    };
    fetchProfile();
  }, [activeTab, navigate]);

  const handleChange = (e) => {
    setUserData({
      ...userData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsLoading(true);

    try {
      const result = await update(userData);

      if (result.success) {
        toast.success('🎉 Account updated successfully!');
      } else {
        toast.error(`❌ ${result.error || 'Updation failed'}`);
      }
    } catch (err) {
      console.log(err)
      toast.error('⚠️ Something went wrong, please try again');
    }

    setIsLoading(false);
  }

  const tabs = [
    { id: 'favorites', name: 'Favorite Properties', icon: Heart },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'history', name: 'Search History', icon: History },
    { id: 'profile', name: 'Profile Settings', icon: User },
    { id: 'settings', name: 'Account Settings', icon: Settings },
    { id: 'help', name: 'Help & Support', icon: BookOpen }
  ];

  const notifications = [
    {
      id: 1,
      type: 'price_drop',
      title: 'Price Drop Alert',
      message: 'Luxury Villa with Ocean View price reduced by ₹50,000',
      date: '2024-01-15',
      read: false
    },
    {
      id: 2,
      type: 'new_property',
      title: 'New Property Match',
      message: 'A new property matching your criteria has been listed',
      date: '2024-01-14',
      read: true
    },
    {
      id: 3,
      type: 'saved_search',
      title: 'Saved Search Update',
      message: '5 new properties found for your saved search "Downtown Apartments"',
      date: '2024-01-13',
      read: true
    }
  ];

  const searchHistory = [
    { id: 1, query: 'Downtown Apartments', location: 'Manhattan, NY', date: '2024-01-15', results: 12 },
    { id: 2, query: 'Family Houses', location: 'Austin, TX', date: '2024-01-14', results: 8 },
    { id: 3, query: 'Luxury Villas', location: 'Beverly Hills, CA', date: '2024-01-13', results: 5 },
    { id: 4, query: 'Studio Apartments', location: 'San Francisco, CA', date: '2024-01-12', results: 15 }
  ];

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center space-x-4">
                <img
                  src={user?.avatar ? user.avatar : '/avatar.png'}
                  alt={user?.name}
                  className="w-16 h-16 rounded-full"
                />
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Welcome back, {user?.name}!</h1>
                  <p className="text-gray-600">{user?.email}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <div className="lg:w-64">
              <nav className="bg-white rounded-lg shadow-md p-4">
                <ul className="space-y-2">
                  {tabs.map((tab) => (
                    <li key={tab.id}>
                      <button
                        onClick={() => setActiveTab(tab.id)}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${activeTab === tab.id
                          ? 'bg-blue-50 text-blue-600 border-r-2 border-blue-600'
                          : 'text-gray-700 hover:bg-gray-50'
                          }`}
                      >
                        <tab.icon className="h-5 w-5" />
                        <span>{tab.name}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            {/* Main Content */}
            <div className="flex-1">
              {activeTab === 'favorites' && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                    <div className="flex items-center space-x-3 mb-6">
                      <Heart className="h-6 w-6 text-red-600" />
                      <h2 className="text-xl font-bold text-gray-900">Favorite Properties</h2>
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm">
                        {favoriteProperties.length}
                      </span>
                    </div>

                    {favoriteProperties.length > 0 ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {favoriteProperties.map((property) => (
                          <PropertyCard key={property.id} property={property} />
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <Heart className="mx-auto h-16 w-16 text-gray-400 mb-4" />
                        <h3 className="text-xl font-medium text-gray-900 mb-2">
                          No favorite properties yet
                        </h3>
                        <p className="text-gray-600 mb-6">
                          Start browsing properties and add them to your favorites
                        </p>
                        <a
                          href="/properties"
                          className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
                        >
                          Browse Properties
                        </a>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {activeTab === 'notifications' && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="bg-white rounded-lg shadow-md p-6">
                    <div className="flex items-center space-x-3 mb-6">
                      <Bell className="h-6 w-6 text-blue-600" />
                      <h2 className="text-xl font-bold text-gray-900">Notifications</h2>
                      <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-sm">
                        {notifications.filter(n => !n.read).length} new
                      </span>
                    </div>

                    <div className="space-y-4">
                      {notifications.map((notification) => (
                        <div
                          key={notification.id}
                          className={`p-4 rounded-lg border ${notification.read ? 'bg-gray-50 border-gray-200' : 'bg-blue-50 border-blue-200'
                            }`}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <h3 className="font-medium text-gray-900 mb-1">{notification.title}</h3>
                              <p className="text-gray-600 text-sm mb-2">{notification.message}</p>
                              <span className="text-xs text-gray-500">{notification.date}</span>
                            </div>
                            {!notification.read && (
                              <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'history' && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="bg-white rounded-lg shadow-md p-6">
                    <div className="flex items-center space-x-3 mb-6">
                      <History className="h-6 w-6 text-blue-600" />
                      <h2 className="text-xl font-bold text-gray-900">Search History</h2>
                    </div>

                    <div className="space-y-4">
                      {searchHistory.map((search) => (
                        <div key={search.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div>
                            <h3 className="font-medium text-gray-900">{search.query}</h3>
                            <div className="flex items-center text-sm text-gray-600 mt-1">
                              <MapPin className="h-3 w-3 mr-1" />
                              <span>{search.location}</span>
                              <span className="mx-2">•</span>
                              <span>{search.results} results</span>
                            </div>
                          </div>
                          <div className="text-right">
                            <span className="text-sm text-gray-500">{search.date}</span>
                            <button className="block text-blue-600 hover:text-blue-700 text-sm mt-1">
                              Search again
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'profile' && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="bg-white rounded-lg shadow-md p-6"
                >
                  <div className="flex items-center space-x-3 mb-6">
                    <User className="h-6 w-6 text-blue-600" />
                    <h2 className="text-xl font-bold text-gray-900">Profile Settings</h2>
                  </div>

                  <form className="space-y-6" onSubmit={handleSubmit}>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        defaultValue={user?.name}
                        name="name"
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        defaultValue={user?.email}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        defaultValue={user?.phone}
                        onChange={handleChange}
                        placeholder="Enter your phone number"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Location
                      </label>
                      <input
                        type="text"
                        name='location'
                        placeholder="Enter your location"
                        defaultValue={user?.location}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Bio
                      </label>
                      <textarea
                        rows={3}
                        name="bio"
                        placeholder="Tell us about yourself"
                        defaultValue={user?.bio}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Date of Birth
                        </label>
                        <input
                          type="date"
                          name="dob"
                          defaultValue={user?.dob}
                          onChange={handleChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Occupation
                        </label>
                        <input
                          type="text"
                          name="occupation"
                          placeholder="Your occupation"
                          defaultValue={user?.occupation}
                          onChange={handleChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2 px-4 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Update Profile
                    </button>
                  </form>
                </motion.div>
              )}

              {activeTab === 'settings' && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="bg-white rounded-lg shadow-md p-6"
                >
                  <div className="flex items-center space-x-3 mb-6">
                    <Settings className="h-6 w-6 text-blue-600" />
                    <h2 className="text-xl font-bold text-gray-900">Account Settings</h2>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-medium text-gray-900 mb-4">Email Preferences</h3>
                      <div className="space-y-3">
                        <label className="flex items-center">
                          <input type="checkbox" defaultChecked className="mr-3" />
                          <span>Email notifications for new properties</span>
                        </label>
                        <label className="flex items-center">
                          <input type="checkbox" defaultChecked className="mr-3" />
                          <span>Price drop alerts for favorite properties</span>
                        </label>
                        <label className="flex items-center">
                          <input type="checkbox" className="mr-3" />
                          <span>Weekly property digest</span>
                        </label>
                        <label className="flex items-center">
                          <input type="checkbox" className="mr-3" />
                          <span>Marketing and promotional emails</span>
                        </label>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-medium text-gray-900 mb-4">Privacy Settings</h3>
                      <div className="space-y-3">
                        <label className="flex items-center">
                          <input type="checkbox" defaultChecked className="mr-3" />
                          <span>Make my profile public</span>
                        </label>
                        <label className="flex items-center">
                          <input type="checkbox" className="mr-3" />
                          <span>Allow agents to contact me</span>
                        </label>
                        <label className="flex items-center">
                          <input type="checkbox" defaultChecked className="mr-3" />
                          <span>Show my activity status</span>
                        </label>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-medium text-gray-900 mb-4">Account Security</h3>
                      <div className="space-y-3">
                        <button className="w-full text-left px-4 py-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                          Change Password
                        </button>
                        <button className="w-full text-left px-4 py-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                          Enable Two-Factor Authentication
                        </button>
                        <button className="w-full text-left px-4 py-3 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-colors">
                          Delete Account
                        </button>
                      </div>
                    </div>

                    <button className="w-full py-2 px-4 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">
                      Save Settings
                    </button>
                  </div>
                </motion.div>
              )}

              {activeTab === 'help' && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="bg-white rounded-lg shadow-md p-6"
                >
                  <div className="flex items-center space-x-3 mb-6">
                    <BookOpen className="h-6 w-6 text-blue-600" />
                    <h2 className="text-xl font-bold text-gray-900">Help & Support</h2>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-medium text-gray-900 mb-4">Frequently Asked Questions</h3>
                      <div className="space-y-3">
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <h4 className="font-medium text-gray-900 mb-2">How do I save properties to favorites?</h4>
                          <p className="text-gray-600 text-sm">Click the heart icon on any property card to add it to your favorites list.</p>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <h4 className="font-medium text-gray-900 mb-2">How do I contact an agent?</h4>
                          <p className="text-gray-600 text-sm">Visit the property detail page and click the "Contact Agent" button to get in touch.</p>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <h4 className="font-medium text-gray-900 mb-2">Can I schedule property viewings?</h4>
                          <p className="text-gray-600 text-sm">Yes, contact the listing agent directly to schedule a viewing at your convenience.</p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-medium text-gray-900 mb-4">Contact Support</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 border border-gray-200 rounded-lg">
                          <h4 className="font-medium text-gray-900 mb-2">Email Support</h4>
                          <p className="text-gray-600 text-sm mb-2">support@estatehub.com</p>
                          <p className="text-gray-500 text-xs">Response within 24 hours</p>
                        </div>
                        <div className="p-4 border border-gray-200 rounded-lg">
                          <h4 className="font-medium text-gray-900 mb-2">Phone Support</h4>
                          <p className="text-gray-600 text-sm mb-2">+1 (555) 123-4567</p>
                          <p className="text-gray-500 text-xs">Mon-Fri 9AM-6PM EST</p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <button className="p-4 text-left bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                          <h4 className="font-medium text-blue-900 mb-1">User Guide</h4>
                          <p className="text-blue-700 text-sm">Learn how to use the platform</p>
                        </button>
                        <button className="p-4 text-left bg-green-50 rounded-lg hover:bg-green-100 transition-colors">
                          <h4 className="font-medium text-green-900 mb-1">Report Issue</h4>
                          <p className="text-green-700 text-sm">Report a bug or problem</p>
                        </button>
                        <button className="p-4 text-left bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors">
                          <h4 className="font-medium text-purple-900 mb-1">Feature Request</h4>
                          <p className="text-purple-700 text-sm">Suggest new features</p>
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
};

export default UserDashboard;