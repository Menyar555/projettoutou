import { Moon, Bell, Lock, Globe, Zap, ToggleRight } from 'lucide-react';
import { useState } from 'react';

export default function Settings() {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [emailDigest, setEmailDigest] = useState(true);

  const settingsSections = [
    {
      title: 'Appearance',
      icon: Moon,
      items: [
        { label: 'Dark Mode', enabled: darkMode, setter: setDarkMode },
      ],
    },
    {
      title: 'Notifications',
      icon: Bell,
      items: [
        { label: 'Push Notifications', enabled: notifications, setter: setNotifications },
        { label: 'Email Digest', enabled: emailDigest, setter: setEmailDigest },
      ],
    },
  ];

  const privacySettings = [
    { name: 'Profile Visibility', value: 'Public', description: 'Your profile is visible to other students' },
    { name: 'Search Visibility', value: 'Enabled', description: 'Your profile appears in search results' },
    { name: 'Assignment Sharing', value: 'Disabled', description: 'Share assignment progress with classmates' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600 mt-1">Customize your Smart Campus experience</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {settingsSections.map((section) => {
            const Icon = section.icon;
            return (
              <div key={section.title} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <Icon className="text-blue-600" size={24} />
                  <h2 className="text-xl font-bold text-gray-900">{section.title}</h2>
                </div>
                <div className="space-y-4">
                  {section.items.map((item) => (
                    <div key={item.label} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <label className="text-gray-900 font-medium cursor-pointer">{item.label}</label>
                      <button
                        onClick={() => item.setter(!item.enabled)}
                        className={`relative w-14 h-8 rounded-full transition-colors ${
                          item.enabled ? 'bg-blue-600' : 'bg-gray-300'
                        }`}
                      >
                        <span
                          className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${
                            item.enabled ? 'translate-x-6' : ''
                          }`}
                        ></span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center space-x-3 mb-4">
              <Zap className="text-blue-600" size={24} />
              <h2 className="text-xl font-bold text-gray-900">Academic Preferences</h2>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-sm font-semibold text-gray-700 block mb-2">Study Reminders</label>
                <select className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Every 30 minutes</option>
                  <option>Every hour</option>
                  <option>Every 2 hours</option>
                  <option>Disabled</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700 block mb-2">Class Notifications</label>
                <select className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>15 minutes before</option>
                  <option>30 minutes before</option>
                  <option>1 hour before</option>
                  <option>Disabled</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center space-x-3 mb-4">
              <Globe className="text-blue-600" size={24} />
              <h2 className="text-lg font-bold text-gray-900">Privacy & Security</h2>
            </div>
            <div className="space-y-3">
              {privacySettings.map((setting, index) => (
                <div key={index} className="p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-semibold text-gray-900">{setting.name}</p>
                    <span className="text-xs font-medium bg-blue-100 text-blue-700 px-2 py-1 rounded">
                      {setting.value}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600">{setting.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-teal-500 rounded-xl p-6 text-white">
            <h3 className="font-bold text-lg mb-2">Two-Factor Authentication</h3>
            <p className="text-sm text-blue-50 mb-4">Enhance your account security</p>
            <button className="w-full bg-white text-blue-700 font-semibold py-2 px-4 rounded-lg hover:bg-blue-50 transition-colors">
              Enable 2FA
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-bold text-gray-900 mb-3">Danger Zone</h3>
            <button className="w-full px-4 py-2 border-2 border-red-200 text-red-700 font-semibold rounded-lg hover:bg-red-50 transition-colors">
              Reset Progress
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
