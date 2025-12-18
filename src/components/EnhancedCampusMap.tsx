import { MapPin, Building2, Coffee, BookOpen, Stethoscope, UtensilsCrossed, Navigation, Search, Info } from 'lucide-react';
import { useState } from 'react';

export default function EnhancedCampusMap() {
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'academic' | 'services' | 'facilities'>('all');

  const locations = [
    {
      id: '1',
      name: 'Main Library',
      type: 'facilities',
      category: 'Library',
      x: 25,
      y: 35,
      color: 'bg-blue-600',
      icon: BookOpen,
      details: {
        hours: '7:00 AM - 10:00 PM',
        capacity: 500,
        available: true,
        floors: 5,
        services: ['WiFi', 'Study Rooms', 'Computers', 'Printers'],
      },
    },
    {
      id: '2',
      name: 'Science Building',
      type: 'academic',
      category: 'Academic',
      x: 60,
      y: 25,
      color: 'bg-teal-600',
      icon: Building2,
      details: {
        departments: ['Physics', 'Chemistry', 'Biology'],
        classrooms: 24,
        labs: 8,
        available: true,
        services: ['Labs', 'Classrooms', 'Offices'],
      },
    },
    {
      id: '3',
      name: 'Student Center',
      type: 'services',
      category: 'Cafeteria',
      x: 45,
      y: 60,
      color: 'bg-green-600',
      icon: UtensilsCrossed,
      details: {
        hours: '8:00 AM - 8:00 PM',
        capacity: 300,
        available: true,
        dining: ['Main Cafeteria', 'Coffee Shop', 'Vending Machines'],
        services: ['Dining', 'Lounge', 'Recreation'],
      },
    },
    {
      id: '4',
      name: 'Engineering Hall',
      type: 'academic',
      category: 'Academic',
      x: 70,
      y: 45,
      color: 'bg-teal-600',
      icon: Building2,
      details: {
        departments: ['Software', 'Electrical', 'Mechanical'],
        labs: 12,
        classrooms: 18,
        available: true,
        services: ['Maker Space', 'Labs', 'Classrooms'],
      },
    },
    {
      id: '5',
      name: 'Health Center',
      type: 'services',
      category: 'Health',
      x: 35,
      y: 75,
      color: 'bg-red-600',
      icon: Stethoscope,
      details: {
        hours: '8:00 AM - 5:00 PM',
        services: ['Medical Clinic', 'Counseling', 'Wellness'],
        available: true,
        staff: 15,
        emergency: '911',
      },
    },
    {
      id: '6',
      name: 'Coffee Shop',
      type: 'services',
      category: 'Cafe',
      x: 55,
      y: 50,
      color: 'bg-yellow-600',
      icon: Coffee,
      details: {
        hours: '7:00 AM - 6:00 PM',
        seating: 50,
        available: true,
        specialties: ['Coffee', 'Pastries', 'Snacks'],
      },
    },
  ];

  const filteredLocations = locations.filter((loc) => {
    const matchesSearch = loc.name.toLowerCase().includes(searchTerm.toLowerCase());
    if (selectedCategory === 'all') return matchesSearch;
    return matchesSearch && loc.type === selectedCategory;
  });

  const selectedLocationDetails = locations.find((l) => l.id === selectedLocation);

  const roomAvailability = [
    { room: 'Room 301', building: 'Science Building', status: 'available', until: '12:00 PM', capacity: 40 },
    { room: 'Lab 105', building: 'Engineering Hall', status: 'occupied', until: '2:00 PM', capacity: 25 },
    { room: 'Room 204', building: 'Science Building', status: 'available', until: '1:00 PM', capacity: 35 },
    { room: 'Room 402', building: 'Engineering Hall', status: 'available', until: '3:00 PM', capacity: 45 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Campus Map</h1>
        <p className="text-gray-600 mt-1">Navigate campus with real-time room availability</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search locations..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value as any)}
          className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">All Locations</option>
          <option value="academic">Academic</option>
          <option value="services">Services</option>
          <option value="facilities">Facilities</option>
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="relative bg-gradient-to-br from-green-50 to-blue-50 rounded-lg h-[500px] overflow-hidden border-2 border-gray-200">
              <svg className="absolute inset-0 w-full h-full opacity-10">
                <defs>
                  <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
                    <path d="M 50 0 L 0 0 0 50" fill="none" stroke="gray" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>

              <div className="absolute top-4 left-4 bg-white px-3 py-2 rounded-lg shadow-md z-10">
                <p className="text-xs font-bold text-gray-700">Smart Campus Map</p>
              </div>

              {filteredLocations.map((location) => {
                const Icon = location.icon;
                return (
                  <div
                    key={location.id}
                    className="absolute group cursor-pointer"
                    style={{ left: `${location.x}%`, top: `${location.y}%` }}
                    onClick={() => setSelectedLocation(location.id)}
                  >
                    <div
                      className={`${location.color} w-10 h-10 rounded-full flex items-center justify-center shadow-lg transform transition-transform hover:scale-125 z-20`}
                    >
                      <Icon className="text-white" size={20} />
                    </div>
                    <div className="absolute left-1/2 transform -translate-x-1/2 mt-2 bg-white px-3 py-2 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-30 border border-gray-200">
                      <p className="text-sm font-semibold text-gray-900">{location.name}</p>
                      <p className="text-xs text-gray-600">{location.category}</p>
                      <div className="flex items-center space-x-1 mt-1">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-xs text-green-700 font-semibold">Open</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-teal-600 rounded"></div>
                <span className="text-sm text-gray-700">Academic</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-600 rounded"></div>
                <span className="text-sm text-gray-700">Services</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-600 rounded"></div>
                <span className="text-sm text-gray-700">Facilities</span>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {selectedLocationDetails ? (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-start space-x-3 mb-4">
                <div className={`${selectedLocationDetails.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                  <selectedLocationDetails.icon className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{selectedLocationDetails.name}</h3>
                  <span className="text-xs bg-green-100 text-green-700 font-bold px-2 py-1 rounded">
                    Open
                  </span>
                </div>
              </div>

              <div className="space-y-3 text-sm">
                {Object.entries(selectedLocationDetails.details).map(([key, value]) => (
                  <div key={key} className="border-t pt-2">
                    <p className="text-gray-600 font-semibold">{key.charAt(0).toUpperCase() + key.slice(1)}:</p>
                    {Array.isArray(value) ? (
                      <div className="flex flex-wrap gap-2 mt-1">
                        {value.map((item) => (
                          <span key={item} className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                            {item}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-900 font-medium mt-1">{String(value)}</p>
                    )}
                  </div>
                ))}
              </div>

              <button className="w-full mt-4 py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold flex items-center justify-center space-x-2 transition-colors">
                <Navigation size={18} />
                <span>Get Directions</span>
              </button>
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <Info className="text-gray-400 mx-auto mb-2" size={32} />
              <p className="text-gray-600 text-center">Select a location to view details</p>
            </div>
          )}

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-3">Quick Access</h3>
            <div className="space-y-2">
              {locations.slice(0, 4).map((loc) => (
                <button
                  key={loc.id}
                  onClick={() => setSelectedLocation(loc.id)}
                  className="w-full text-left p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <p className="text-sm font-semibold text-gray-900">{loc.name}</p>
                  <p className="text-xs text-gray-600">{loc.category}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Room Availability</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-2 px-4 font-semibold text-gray-700">Room</th>
                <th className="text-left py-2 px-4 font-semibold text-gray-700">Building</th>
                <th className="text-left py-2 px-4 font-semibold text-gray-700">Capacity</th>
                <th className="text-left py-2 px-4 font-semibold text-gray-700">Status</th>
                <th className="text-left py-2 px-4 font-semibold text-gray-700">Until</th>
              </tr>
            </thead>
            <tbody>
              {roomAvailability.map((room, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium text-gray-900">{room.room}</td>
                  <td className="py-3 px-4 text-gray-700">{room.building}</td>
                  <td className="py-3 px-4 text-gray-700">{room.capacity} people</td>
                  <td className="py-3 px-4">
                    <span
                      className={`text-xs font-bold px-2 py-1 rounded ${
                        room.status === 'available'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-orange-100 text-orange-700'
                      }`}
                    >
                      {room.status.charAt(0).toUpperCase() + room.status.slice(1)}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-700">{room.until}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
