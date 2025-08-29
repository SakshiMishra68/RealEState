import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Save, Eye, EyeOff, Plus, Trash2, Edit } from 'lucide-react';
import { useAdmin } from '../../contexts/AdminContext';

const BannerSettings = () => {
  const { bannerSettings, updateBannerSettings } = useAdmin();
  const [settings, setSettings] = useState(bannerSettings);
  const [isSaving, setIsSaving] = useState(false);
  const [editingSlide, setEditingSlide] = useState(null);

  const handleSettingsChange = (field, value) => {
    setSettings(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSlideChange = (slideId, field, value) => {
    setSettings(prev => ({
      ...prev,
      slides: prev.slides.map(slide =>
        slide.id === slideId ? { ...slide, [field]: value } : slide
      )
    }));
  };

  const addSlide = () => {
    const newSlide = {
      id: Date.now(),
      title: 'New Slide Title',
      subtitle: 'New slide subtitle',
      backgroundImage: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1600',
      isActive: true
    };
    setSettings(prev => ({
      ...prev,
      slides: [...prev.slides, newSlide]
    }));
  };

  const removeSlide = (slideId) => {
    setSettings(prev => ({
      ...prev,
      slides: prev.slides.filter(slide => slide.id !== slideId)
    }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    // Simulate save delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    updateBannerSettings(settings);
    setIsSaving(false);
  };

  const presetImages = [
    'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1600',
    'https://images.pexels.com/photos/1571463/pexels-photo-1571463.jpeg?auto=compress&cs=tinysrgb&w=1600',
    'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=1600',
    'https://images.pexels.com/photos/1571471/pexels-photo-1571471.jpeg?auto=compress&cs=tinysrgb&w=1600'
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">Banner Slider Settings</h2>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => handleSettingsChange('autoPlay', !settings.autoPlay)}
            className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
              settings.autoPlay
                ? 'bg-green-100 text-green-700'
                : 'bg-gray-100 text-gray-600'
            }`}
          >
            {settings.autoPlay ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
            <span>{settings.autoPlay ? 'Auto Play' : 'Manual'}</span>
          </button>
        </div>
      </div>

      <div className="space-y-6">
        {/* Slider Settings */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Slides</h3>
            <button
              onClick={addSlide}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="h-4 w-4" />
              <span>Add Slide</span>
            </button>
          </div>

          <div className="space-y-4">
            {settings.slides.map((slide, index) => (
              <div key={slide.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-medium text-gray-900">Slide {index + 1}</h4>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setEditingSlide(editingSlide === slide.id ? null : slide.id)}
                      className="p-2 text-gray-600 hover:text-blue-600 transition-colors"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleSlideChange(slide.id, 'isActive', !slide.isActive)}
                      className={`p-2 rounded transition-colors ${
                        slide.isActive ? 'text-green-600' : 'text-gray-400'
                      }`}
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                    {settings.slides.length > 1 && (
                      <button
                        onClick={() => removeSlide(slide.id)}
                        className="p-2 text-gray-600 hover:text-red-600 transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>

                {editingSlide === slide.id && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Title
                      </label>
                      <input
                        type="text"
                        value={slide.title}
                        onChange={(e) => handleSlideChange(slide.id, 'title', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Subtitle
                      </label>
                      <textarea
                        value={slide.subtitle}
                        onChange={(e) => handleSlideChange(slide.id, 'subtitle', e.target.value)}
                        rows={2}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Background Image URL
                      </label>
                      <input
                        type="url"
                        value={slide.backgroundImage}
                        onChange={(e) => handleSlideChange(slide.id, 'backgroundImage', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                )}

                {/* Slide Preview */}
                <div
                  className="mt-4 h-32 rounded-lg overflow-hidden bg-cover bg-center relative"
                  style={{ backgroundImage: `url(${slide.backgroundImage})` }}
                >
                  <div className="absolute inset-0 bg-black bg-opacity-50"></div>
                  <div className="relative z-10 h-full flex flex-col items-center justify-center text-center text-white px-4">
                    <h3 className="text-lg font-bold mb-1">{slide.title}</h3>
                    <p className="text-sm">{slide.subtitle}</p>
                  </div>
                  {!slide.isActive && (
                    <div className="absolute inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center">
                      <span className="text-white font-medium">Inactive</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Slider Interval */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Auto Play Interval (seconds)
          </label>
          <input
            type="number"
            min="3"
            max="10"
            value={settings.interval / 1000}
            onChange={(e) => handleSettingsChange('interval', parseInt(e.target.value) * 1000)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="flex items-center space-x-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Save className="h-4 w-4" />
            <span>{isSaving ? 'Saving...' : 'Save Changes'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default BannerSettings;