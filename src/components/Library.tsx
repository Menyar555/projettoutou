import { BookOpen, Download, Heart, Calendar, MapPin, Search, Filter } from 'lucide-react';
import { useState } from 'react';

export default function Library() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [reservedBooks, setReservedBooks] = useState<string[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);

  const books = [
    {
      id: '1',
      title: 'Introduction to Algorithms',
      author: 'Cormen, Leiserson',
      isbn: '978-0262033848',
      major: 'Computer Science',
      copies: 3,
      location: 'Building A, Shelf 2-C',
      digital: true,
      image: '📕',
    },
    {
      id: '2',
      title: 'The Web Design Book',
      author: 'Williams',
      isbn: '978-0133966151',
      major: 'Computer Science',
      copies: 2,
      location: 'Building B, Shelf 5-A',
      digital: true,
      image: '📙',
    },
    {
      id: '3',
      title: 'Database Design',
      author: 'C.J. Date',
      isbn: '978-0136016700',
      major: 'Computer Science',
      copies: 1,
      location: 'Building A, Shelf 3-B',
      digital: false,
      image: '📗',
    },
    {
      id: '4',
      title: 'Machine Learning Basics',
      author: 'Murphy',
      isbn: '978-0262018029',
      major: 'Computer Science',
      copies: 2,
      location: 'Building C, Shelf 1-D',
      digital: true,
      image: '📕',
    },
    {
      id: '5',
      title: 'Discrete Mathematics',
      author: 'Rosen',
      isbn: '978-0073383090',
      major: 'Mathematics',
      copies: 4,
      location: 'Building A, Shelf 4-A',
      digital: true,
      image: '📘',
    },
    {
      id: '6',
      title: 'Linear Algebra Done Right',
      author: 'Axler',
      isbn: '978-3319110790',
      major: 'Mathematics',
      copies: 2,
      location: 'Building B, Shelf 2-B',
      digital: false,
      image: '📙',
    },
  ];

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.isbn.includes(searchTerm);

    if (selectedCategory === 'all') return matchesSearch;
    return matchesSearch && book.major === selectedCategory;
  });

  const toggleReservation = (bookId: string) => {
    setReservedBooks((prev) =>
      prev.includes(bookId) ? prev.filter((id) => id !== bookId) : [...prev, bookId]
    );
  };

  const toggleFavorite = (bookId: string) => {
    setFavorites((prev) =>
      prev.includes(bookId) ? prev.filter((id) => id !== bookId) : [...prev, bookId]
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Library Resources</h1>
        <p className="text-gray-600 mt-1">Search, reserve books and access digital resources</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search books by title, author, or ISBN..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex items-center space-x-2">
          <Filter size={20} className="text-gray-600" />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Categories</option>
            <option value="Computer Science">Computer Science</option>
            <option value="Mathematics">Mathematics</option>
            <option value="Physics">Physics</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBooks.map((book) => (
          <div
            key={book.id}
            className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-lg hover:border-blue-200 transition-all overflow-hidden"
          >
            <div className="bg-gradient-to-br from-blue-50 to-teal-50 p-6 h-32 flex items-center justify-center">
              <span className="text-6xl">{book.image}</span>
            </div>

            <div className="p-6">
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-lg font-bold text-gray-900 flex-1">{book.title}</h3>
                <button
                  onClick={() => toggleFavorite(book.id)}
                  className="ml-2 text-gray-400 hover:text-red-500 transition-colors"
                >
                  <Heart
                    size={18}
                    fill={favorites.includes(book.id) ? 'currentColor' : 'none'}
                    color={favorites.includes(book.id) ? '#ef4444' : 'currentColor'}
                  />
                </button>
              </div>

              <p className="text-sm text-gray-600 mb-1">{book.author}</p>
              <p className="text-xs text-gray-500 mb-4">ISBN: {book.isbn}</p>

              <div className="space-y-2 mb-4">
                <div className="flex items-center space-x-2 text-sm text-gray-700">
                  <MapPin size={14} />
                  <span>{book.location}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">
                    <span className="font-semibold">{book.copies}</span> available
                  </span>
                  {book.digital && (
                    <span className="text-xs font-bold text-blue-700 bg-blue-100 px-2 py-1 rounded">
                      Digital
                    </span>
                  )}
                </div>
              </div>

              <div className="flex space-x-2">
                {book.digital && (
                  <button className="flex-1 py-2 px-3 bg-teal-50 hover:bg-teal-100 text-teal-700 font-semibold rounded-lg transition-colors flex items-center justify-center space-x-1">
                    <Download size={16} />
                    <span className="text-sm">PDF</span>
                  </button>
                )}
                <button
                  onClick={() => toggleReservation(book.id)}
                  className={`flex-1 py-2 px-3 font-semibold rounded-lg transition-colors ${
                    reservedBooks.includes(book.id)
                      ? 'bg-green-100 hover:bg-green-200 text-green-700'
                      : 'bg-blue-100 hover:bg-blue-200 text-blue-700'
                  }`}
                >
                  {reservedBooks.includes(book.id) ? 'Reserved' : 'Reserve'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">My Reservations</h2>
          {reservedBooks.length === 0 ? (
            <p className="text-gray-600">No reservations yet</p>
          ) : (
            <div className="space-y-3">
              {books
                .filter((b) => reservedBooks.includes(b.id))
                .map((book) => (
                  <div key={book.id} className="p-3 bg-gray-50 rounded-lg">
                    <p className="font-semibold text-gray-900">{book.title}</p>
                    <p className="text-xs text-gray-600 mt-1">{book.author}</p>
                    <div className="flex items-center space-x-2 mt-2 text-xs text-gray-600">
                      <Calendar size={12} />
                      <span>Pickup: Within 48 hours</span>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Library Information</h2>
          <div className="space-y-3">
            <div className="p-3 bg-blue-50 rounded-lg">
              <p className="text-sm font-semibold text-gray-900">Opening Hours</p>
              <p className="text-sm text-gray-600 mt-1">Mon-Fri: 7:00 AM - 10:00 PM</p>
              <p className="text-sm text-gray-600">Sat-Sun: 9:00 AM - 6:00 PM</p>
            </div>
            <div className="p-3 bg-teal-50 rounded-lg">
              <p className="text-sm font-semibold text-gray-900">Total Collections</p>
              <p className="text-sm text-gray-600 mt-1">Physical: 15,000+ books</p>
              <p className="text-sm text-gray-600">Digital: 5,000+ resources</p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <p className="text-sm font-semibold text-gray-900">Loan Period</p>
              <p className="text-sm text-gray-600 mt-1">Standard: 21 days</p>
              <p className="text-sm text-gray-600">Renewable: Up to 2 times</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
