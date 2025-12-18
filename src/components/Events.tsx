import { Calendar, MapPin, Users, Clock, Ticket, Heart, Share2, Search } from 'lucide-react';
import { useState } from 'react';

export default function Events() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<'all' | 'clubs' | 'events'>('all');
  const [registeredEvents, setRegisteredEvents] = useState<string[]>(['1']);
  const [favorites, setFavorites] = useState<string[]>([]);

  const events = [
    {
      id: '1',
      title: 'AI/ML Webinar Series',
      type: 'event',
      organizer: 'Tech Club',
      date: '2024-12-20',
      time: '18:00',
      location: 'Auditorium A',
      capacity: 150,
      registered: 89,
      description: 'Learn about cutting-edge AI and machine learning technologies',
      tags: ['Tech', 'AI', 'Learning'],
      image: '🤖',
    },
    {
      id: '2',
      title: 'Coding Bootcamp 2024',
      type: 'event',
      organizer: 'Developer Hub',
      date: '2024-12-15',
      time: '10:00',
      location: 'Building A, Lab 1',
      capacity: 50,
      registered: 45,
      description: '3-day intensive coding bootcamp covering full-stack development',
      tags: ['Coding', 'Bootcamp', 'Web'],
      image: '💻',
    },
    {
      id: '3',
      title: 'Computer Science Club',
      type: 'clubs',
      organizer: 'CS Department',
      date: 'Weekly',
      time: 'Wed 17:00',
      location: 'Building B, Room 301',
      capacity: 100,
      registered: 67,
      description: 'Weekly meetings discussing latest in CS and career opportunities',
      tags: ['Club', 'Networking', 'CS'],
      image: '👥',
    },
    {
      id: '4',
      title: 'Hackathon 2024',
      type: 'event',
      organizer: 'Innovation Club',
      date: '2024-12-22',
      time: '09:00',
      location: 'Building C, Main Hall',
      capacity: 200,
      registered: 156,
      description: '24-hour hackathon with prizes and networking opportunities',
      tags: ['Hackathon', 'Innovation', 'Competition'],
      image: '🏆',
    },
    {
      id: '5',
      title: 'Mathematics Study Group',
      type: 'clubs',
      organizer: 'Math Club',
      date: 'Bi-weekly',
      time: 'Thu 15:00',
      location: 'Building A, Room 205',
      capacity: 30,
      registered: 22,
      description: 'Collaborative study sessions for discrete math and calculus',
      tags: ['Club', 'Study', 'Math'],
      image: '📐',
    },
    {
      id: '6',
      title: 'Career Fair 2024',
      type: 'event',
      organizer: 'Career Services',
      date: '2024-12-18',
      time: '14:00',
      location: 'Gymnasium',
      capacity: 500,
      registered: 234,
      description: 'Meet top companies recruiting on campus',
      tags: ['Career', 'Recruitment', 'Networking'],
      image: '💼',
    },
  ];

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.organizer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()));

    if (selectedType === 'all') return matchesSearch;
    return matchesSearch && event.type === selectedType;
  });

  const toggleRegistration = (eventId: string) => {
    setRegisteredEvents((prev) =>
      prev.includes(eventId)
        ? prev.filter((id) => id !== eventId)
        : [...prev, eventId]
    );
  };

  const toggleFavorite = (eventId: string) => {
    setFavorites((prev) =>
      prev.includes(eventId)
        ? prev.filter((id) => id !== eventId)
        : [...prev, eventId]
    );
  };

  const upcomingEvents = events.slice(0, 3);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Events & Clubs</h1>
        <p className="text-gray-600 mt-1">Discover campus events and join student organizations</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <p className="text-sm text-gray-600">Registered Events</p>
          <p className="text-3xl font-bold text-blue-700 mt-1">{registeredEvents.length}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <p className="text-sm text-gray-600">Active Clubs</p>
          <p className="text-3xl font-bold text-teal-700 mt-1">
            {events.filter((e) => e.type === 'clubs').length}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <p className="text-sm text-gray-600">Upcoming</p>
          <p className="text-3xl font-bold text-green-700 mt-1">
            {events.filter((e) => e.type === 'event').length}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <p className="text-sm text-gray-600">Favorites</p>
          <p className="text-3xl font-bold text-red-700 mt-1">{favorites.length}</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search events and clubs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex items-center space-x-2">
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value as any)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Events</option>
            <option value="clubs">Clubs</option>
            <option value="events">Events</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredEvents.map((event) => (
          <div
            key={event.id}
            className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-lg hover:border-blue-200 transition-all overflow-hidden flex flex-col"
          >
            <div className="bg-gradient-to-r from-blue-50 to-teal-50 p-6 h-24 flex items-center justify-center">
              <span className="text-5xl">{event.image}</span>
            </div>

            <div className="p-6 flex-1 flex flex-col">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <span
                    className={`text-xs font-bold px-2 py-1 rounded ${
                      event.type === 'clubs'
                        ? 'bg-purple-100 text-purple-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}
                  >
                    {event.type === 'clubs' ? 'Club' : 'Event'}
                  </span>
                  <h3 className="text-lg font-bold text-gray-900 mt-2">{event.title}</h3>
                </div>
                <button
                  onClick={() => toggleFavorite(event.id)}
                  className="text-gray-400 hover:text-red-500 transition-colors"
                >
                  <Heart
                    size={20}
                    fill={favorites.includes(event.id) ? 'currentColor' : 'none'}
                    color={favorites.includes(event.id) ? '#ef4444' : 'currentColor'}
                  />
                </button>
              </div>

              <p className="text-sm text-gray-600 mb-4">{event.description}</p>

              <div className="space-y-2 mb-4 text-sm text-gray-700">
                <div className="flex items-center space-x-2">
                  <Calendar size={16} className="text-gray-400" />
                  <span>{event.date}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock size={16} className="text-gray-400" />
                  <span>{event.time}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin size={16} className="text-gray-400" />
                  <span>{event.location}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users size={16} className="text-gray-400" />
                  <span>
                    {event.registered}/{event.capacity} registered
                  </span>
                </div>
              </div>

              <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
                <div
                  className="bg-blue-600 h-2 rounded-full"
                  style={{ width: `${(event.registered / event.capacity) * 100}%` }}
                ></div>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {event.tags.map((tag) => (
                  <span key={tag} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex space-x-2 mt-auto">
                <button
                  onClick={() => toggleRegistration(event.id)}
                  className={`flex-1 py-2 px-3 font-semibold rounded-lg transition-colors ${
                    registeredEvents.includes(event.id)
                      ? 'bg-green-100 hover:bg-green-200 text-green-700'
                      : 'bg-blue-100 hover:bg-blue-200 text-blue-700'
                  }`}
                >
                  {registeredEvents.includes(event.id) ? 'Registered' : 'Register'}
                </button>
                <button className="py-2 px-3 border border-gray-200 hover:bg-gray-50 rounded-lg transition-colors">
                  <Share2 size={18} className="text-gray-600" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Upcoming Highlights</h2>
        <div className="space-y-3">
          {upcomingEvents.map((event) => (
            <div key={event.id} className="p-4 bg-gradient-to-r from-blue-50 to-teal-50 rounded-lg border border-blue-100">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-semibold text-gray-900">{event.title}</p>
                  <p className="text-sm text-gray-600 mt-1">{event.date} at {event.time}</p>
                </div>
                <span className="text-lg">{event.image}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
