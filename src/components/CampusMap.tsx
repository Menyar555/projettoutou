import { MapPin, Building2, Coffee, BookOpen, Search } from 'lucide-react';

export default function CampusMap() {
  const locations = [
    { name: 'Main Library', type: 'Library', icon: BookOpen, x: 30, y: 25, color: 'bg-blue-600' },
    { name: 'Science Building', type: 'Academic', icon: Building2, x: 60, y: 35, color: 'bg-teal-600' },
    { name: 'Student Center', type: 'Facility', icon: Coffee, x: 45, y: 60, color: 'bg-green-600' },
    { name: 'Engineering Hall', type: 'Academic', icon: Building2, x: 70, y: 50, color: 'bg-teal-600' },
    { name: 'Arts Building', type: 'Academic', icon: Building2, x: 25, y: 70, color: 'bg-teal-600' },
  ];

  const quickLinks = [
    { name: 'Main Library', hours: '7:00 AM - 10:00 PM', status: 'Open' },
    { name: 'Student Center', hours: '8:00 AM - 8:00 PM', status: 'Open' },
    { name: 'Computer Lab', hours: '24/7', status: 'Open' },
    { name: 'Cafeteria', hours: '7:00 AM - 9:00 PM', status: 'Open' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Campus Map</h1>
        <p className="text-gray-600 mt-1">Explore buildings and facilities across campus</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <div className="flex items-center space-x-2 mb-4">
          <Search className="text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search for buildings, rooms, or facilities..."
            className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="relative bg-gradient-to-br from-green-50 to-blue-50 rounded-lg h-[500px] overflow-hidden">
              <div className="absolute inset-0 grid grid-cols-8 grid-rows-8 opacity-10">
                {Array.from({ length: 64 }).map((_, i) => (
                  <div key={i} className="border border-gray-300"></div>
                ))}
              </div>

              <div className="absolute top-4 left-4 bg-white px-3 py-2 rounded-lg shadow-md">
                <p className="text-xs font-semibold text-gray-700">Campus Map</p>
              </div>

              {locations.map((location, index) => {
                const Icon = location.icon;
                return (
                  <div
                    key={index}
                    className="absolute group cursor-pointer"
                    style={{ left: `${location.x}%`, top: `${location.y}%` }}
                  >
                    <div className={`${location.color} w-10 h-10 rounded-full flex items-center justify-center shadow-lg transform transition-transform hover:scale-110`}>
                      <Icon className="text-white" size={20} />
                    </div>
                    <div className="absolute left-1/2 transform -translate-x-1/2 mt-2 bg-white px-3 py-2 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                      <p className="text-sm font-semibold text-gray-900">{location.name}</p>
                      <p className="text-xs text-gray-600">{location.type}</p>
                    </div>
                  </div>
                );
              })}

              <div className="absolute bottom-4 right-4 bg-white px-3 py-2 rounded-lg shadow-md">
                <div className="flex items-center space-x-2">
                  <MapPin size={16} className="text-blue-600" />
                  <span className="text-xs font-semibold text-gray-700">You are here</span>
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-blue-600 rounded"></div>
                <span className="text-sm text-gray-700">Library</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-teal-600 rounded"></div>
                <span className="text-sm text-gray-700">Academic Buildings</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-green-600 rounded"></div>
                <span className="text-sm text-gray-700">Facilities</span>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Access</h2>
            <div className="space-y-3">
              {quickLinks.map((link, index) => (
                <div key={index} className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-gray-900">{link.name}</h3>
                    <span className="text-xs font-medium px-2 py-1 bg-green-100 text-green-700 rounded">
                      {link.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{link.hours}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-teal-500 rounded-xl p-6 text-white">
            <h3 className="font-bold text-lg mb-2">Need Directions?</h3>
            <p className="text-sm text-blue-50 mb-4">
              Use the campus assistant chatbot to get step-by-step directions to any location.
            </p>
            <button className="w-full bg-white text-blue-700 font-semibold py-2 px-4 rounded-lg hover:bg-blue-50 transition-colors">
              Ask Assistant
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
