import { Home, Calendar, Map, TrendingUp, MessageCircle, Bell, Settings, User, BarChart3, LogOut, BookOpen, Clock, Users, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import Notifications from './Notifications';

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showMoreMenu, setShowMoreMenu] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'timetable', label: 'Timetable', icon: Calendar },
    { id: 'progress', label: 'Progress', icon: TrendingUp },
    { id: 'map', label: 'Campus Map', icon: Map },
    { id: 'chatbot', label: 'Assistant', icon: MessageCircle },
  ];

  const moreItems = [
    { id: 'courses', label: 'Courses', icon: BookOpen },
    { id: 'pomodoro', label: 'Study (Pomodoro)', icon: Clock },
    { id: 'exams', label: 'Exams', icon: BarChart3 },
    { id: 'library', label: 'Library', icon: BookOpen },
    { id: 'community', label: 'Community', icon: Users },
    { id: 'events', label: 'Events', icon: Calendar },
    { id: 'calendar', label: 'Calendar', icon: Calendar },
    { id: 'enhanced-map', label: 'Campus Map+', icon: Map },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  ];

  const profileItems = [
    { id: 'profile', label: 'My Profile', icon: User },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'logout', label: 'Logout', icon: LogOut },
  ];

  const handleNavigate = (page: string) => {
    onNavigate(page);
    setShowNotifications(false);
    setShowProfile(false);
    setShowMoreMenu(false);
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 backdrop-blur-sm bg-opacity-95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => handleNavigate('dashboard')}>
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-teal-500 rounded-lg flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-sm">SC</span>
            </div>
            <span className="text-xl font-semibold text-gray-900">Smart Campus</span>
          </div>

          <div className="hidden md:flex space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  className={`px-3 py-2 rounded-lg flex items-center space-x-1.5 transition-all text-sm ${
                    isActive
                      ? 'bg-blue-50 text-blue-700 font-semibold'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <Icon size={16} />
                  <span>{item.label}</span>
                </button>
              );
            })}

            <div className="relative">
              <button
                onClick={() => setShowMoreMenu(!showMoreMenu)}
                className="px-3 py-2 rounded-lg flex items-center space-x-1.5 transition-all text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              >
                <span className="font-medium">More</span>
                <ChevronDown size={16} className={`transition-transform ${showMoreMenu ? 'rotate-180' : ''}`} />
              </button>

              {showMoreMenu && (
                <div className="absolute top-full left-0 mt-1 w-48 bg-white rounded-xl shadow-xl border border-gray-200 z-50 overflow-hidden">
                  <div className="py-2">
                    {moreItems.map((item) => {
                      const Icon = item.icon;
                      const isActive = currentPage === item.id;
                      return (
                        <button
                          key={item.id}
                          onClick={() => handleNavigate(item.id)}
                          className={`w-full px-4 py-2 text-left flex items-center space-x-2 transition-colors text-sm ${
                            isActive
                              ? 'bg-blue-50 text-blue-700 font-semibold'
                              : 'text-gray-700 hover:bg-gray-100'
                          }`}
                        >
                          <Icon size={16} />
                          <span>{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Bell size={20} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
              </button>
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-200 p-4 z-50">
                  <h3 className="font-bold text-gray-900 mb-3">Notifications</h3>
                  <Notifications />
                </div>
              )}
            </div>

            <div className="relative">
              <button
                onClick={() => setShowProfile(!showProfile)}
                className="w-9 h-9 bg-gradient-to-br from-blue-600 to-teal-500 rounded-full flex items-center justify-center hover:shadow-lg transition-shadow"
              >
                <span className="text-white text-sm font-medium">JS</span>
              </button>
              {showProfile && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-200 z-50 overflow-hidden">
                  <div className="p-4 border-b border-gray-100 bg-gradient-to-r from-blue-50 to-teal-50">
                    <p className="font-bold text-gray-900">John Smith</p>
                    <p className="text-xs text-gray-600">STU-2024-001</p>
                  </div>
                  <div className="py-2">
                    {profileItems.map((item) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.id}
                          onClick={() => {
                            if (item.id !== 'logout') {
                              handleNavigate(item.id);
                            }
                          }}
                          className={`w-full px-4 py-2 text-left flex items-center space-x-2 transition-colors ${
                            item.id === 'logout'
                              ? 'text-red-600 hover:bg-red-50'
                              : 'text-gray-700 hover:bg-gray-100'
                          }`}
                        >
                          <Icon size={16} />
                          <span className="text-sm">{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="md:hidden border-t border-gray-200 overflow-x-auto">
        <div className="flex py-2 px-2 space-x-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                className={`flex flex-col items-center py-2 px-3 rounded-lg transition-all whitespace-nowrap text-xs ${
                  isActive ? 'bg-blue-100 text-blue-700 font-semibold' : 'text-gray-500'
                }`}
              >
                <Icon size={18} />
                <span className="mt-1">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
