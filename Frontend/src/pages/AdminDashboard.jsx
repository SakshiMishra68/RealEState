import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  Plus,
  Settings,
  Eye,
  Home,
  Users,
  DollarSign,
  TrendingUp,
  Edit,
  Trash2,
  Mail,
  MessageSquare
} from 'lucide-react';
import { useProperty } from '../contexts/PropertyContext';
import { useAdmin } from '../contexts/AdminContext';
import AddPropertyModal from '../components/Admin/AddPropertyModal';
import BannerSettings from '../components/Admin/BannerSettings';
import ContactsManager from '../components/Admin/ContactsManager';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const AdminDashboard = () => {
  const { properties, deleteProperty } = useProperty();
  const { analytics, updateAnalytics, contacts } = useAdmin();
  const [activeTab, setActiveTab] = useState('overview');
  const [showAddProperty, setShowAddProperty] = useState(false);

  useEffect(() => {
    updateAnalytics(properties);
  }, [properties]);

  const tabs = [
    { id: 'overview', name: 'Overview', icon: BarChart3 },
    { id: 'properties', name: 'Properties', icon: Home },
    { id: 'contacts', name: 'Contacts', icon: Mail },
    { id: 'banner', name: 'Banner Settings', icon: Settings }
  ];

  const stats = [
    {
      title: 'Total Properties',
      value: analytics.totalProperties,
      icon: Home,
      color: 'blue',
      change: '+12%'
    },
    {
      title: 'Total Views',
      value: analytics.totalViews,
      icon: Eye,
      color: 'green',
      change: '+8%'
    },
    {
      title: 'Active Users',
      value: analytics.totalUsers,
      icon: Users,
      color: 'purple',
      change: '+15%'
    },
    {
      title: 'Monthly Revenue',
      value: `₹${analytics.monthlyRevenue.toLocaleString()}`,
      icon: DollarSign,
      color: 'yellow',
      change: '+23%'
    },
    {
      title: 'New Contacts',
      // value: contacts.filter(c => c.status === 'new').length,
      value: 0,
      icon: MessageSquare,
      color: 'indigo',
      change: '+5%'
    }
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
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
              <p className="text-gray-600">Manage your real estate platform</p>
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
              {activeTab === 'overview' && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="space-y-6"
                >
                  {/* Stats Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat, index) => (
                      <motion.div
                        key={stat.title}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        className="bg-white rounded-lg shadow-md p-6"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                          </div>
                          <div className={`p-3 rounded-full bg-${stat.color}-100`}>
                            <stat.icon className={`h-6 w-6 text-${stat.color}-600`} />
                          </div>
                        </div>
                        <div className="mt-4 flex items-center">
                          <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                          <span className="text-sm text-green-500 font-medium">{stat.change}</span>
                          <span className="text-sm text-gray-500 ml-1">from last month</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Recent Properties */}
                  <div className="bg-white rounded-lg shadow-md p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Properties</h3>
                    <div className="space-y-4">
                      {properties.slice(0, 5).map((property) => (
                        <div key={property.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center space-x-4">
                            <img
                              src={property.images[0]?.imageUrl}
                              alt={property.title}
                              className="w-12 h-12 rounded-lg object-cover"
                            />
                            <div>
                              <h4 className="font-medium text-gray-900">{property.title}</h4>
                              <p className="text-sm text-gray-600">{property.location}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-blue-600">
                              ₹{property.price.toLocaleString()}
                            </p>
                            <div className="flex items-center text-sm text-gray-500">
                              <Eye className="h-3 w-3 mr-1" />
                              {property.views} views
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'properties' && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="bg-white rounded-lg shadow-md p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-xl font-bold text-gray-900">Manage Properties</h2>
                      <button
                        onClick={() => setShowAddProperty(true)}
                        className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        <Plus className="h-5 w-5" />
                        <span>Add Property</span>
                      </button>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full table-auto">
                        <thead>
                          <tr className="border-b border-gray-200">
                            <th className="text-left py-3 px-4">Property</th>
                            <th className="text-left py-3 px-4">Price</th>
                            <th className="text-left py-3 px-4">Status</th>
                            <th className="text-left py-3 px-4">Views</th>
                            <th className="text-left py-3 px-4">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {properties.map((property) => (
                            <tr key={property.id} className="border-b border-gray-100">
                              <td className="py-4 px-4">
                                <div className="flex items-center space-x-3">
                                  <img
                                    src={property.images[0]?.imageUrl}
                                    alt={property.title}
                                    className="w-12 h-12 rounded-lg object-cover"
                                  />
                                  <div>
                                    <p className="font-medium text-gray-900">{property.title}</p>
                                    <p className="text-sm text-gray-600">{property.location}</p>
                                  </div>
                                </div>
                              </td>
                              <td className="py-4 px-4">
                                <span className="font-semibold text-blue-600">
                                  ₹{property.price.toLocaleString()}
                                </span>
                              </td>
                              <td className="py-4 px-4">
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${property.status === 'sale' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                                  }`}>
                                  For {property.status === 'sale' ? 'Sale' : 'Rent'}
                                </span>
                              </td>
                              <td className="py-4 px-4">
                                <div className="flex items-center text-gray-600">
                                  <Eye className="h-4 w-4 mr-1" />
                                  {property.views}
                                </div>
                              </td>
                              <td className="py-4 px-4">
                                <div className="flex space-x-2">
                                  {/* <button className="p-2 text-gray-600 hover:text-blue-600 transition-colors">
                                    <Edit className="h-4 w-4" />
                                  </button> */}
                                  <button
                                    onClick={() => deleteProperty(property.id)}
                                    className="p-2 text-gray-600 hover:text-red-600 transition-colors"
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'contacts' && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <ContactsManager />
                </motion.div>
              )}

              {activeTab === 'banner' && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <BannerSettings />
                </motion.div>
              )}
            </div>
          </div>
        </div>

        {/* Add Property Modal */}
        {showAddProperty && (
          <AddPropertyModal
            onClose={() => setShowAddProperty(false)}
          />
        )}
      </div>
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
};

export default AdminDashboard;