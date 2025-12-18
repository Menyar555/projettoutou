import { BookOpen, Users, Clock, Award, Filter, Search, Check } from 'lucide-react';
import { useState } from 'react';

export default function Courses() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'enrolled' | 'available'>('all');
  const [enrolledCourses, setEnrolledCourses] = useState(['CS201', 'CS203', 'MATH101']);

  const allCourses = [
    {
      code: 'CS201',
      title: 'Data Structures',
      instructor: 'Dr. Smith',
      credits: 3,
      schedule: 'MWF 09:00-10:00',
      room: 'Room 301',
      enrolled: 45,
      capacity: 50,
      description: 'Learn fundamental data structures and their applications',
      isEnrolled: true,
    },
    {
      code: 'CS202',
      title: 'Web Development',
      instructor: 'Prof. Johnson',
      credits: 4,
      schedule: 'TTh 11:00-12:30',
      room: 'Lab 105',
      enrolled: 38,
      capacity: 40,
      description: 'Master modern web technologies and frameworks',
      isEnrolled: false,
    },
    {
      code: 'CS203',
      title: 'Database Systems',
      instructor: 'Dr. Williams',
      credits: 3,
      schedule: 'MWF 14:00-15:00',
      room: 'Room 204',
      enrolled: 32,
      capacity: 35,
      description: 'Design and manage relational databases',
      isEnrolled: true,
    },
    {
      code: 'CS204',
      title: 'Algorithms',
      instructor: 'Prof. Brown',
      credits: 4,
      schedule: 'TTh 09:00-10:30',
      room: 'Room 402',
      enrolled: 42,
      capacity: 45,
      description: 'Study algorithm design and complexity analysis',
      isEnrolled: false,
    },
    {
      code: 'MATH101',
      title: 'Discrete Mathematics',
      instructor: 'Dr. Davis',
      credits: 3,
      schedule: 'MWF 10:00-11:00',
      room: 'Room 305',
      enrolled: 55,
      capacity: 60,
      description: 'Foundations of discrete mathematics and logic',
      isEnrolled: true,
    },
    {
      code: 'CS205',
      title: 'Machine Learning',
      instructor: 'Prof. Garcia',
      credits: 3,
      schedule: 'TTh 14:00-15:30',
      room: 'Lab 201',
      enrolled: 28,
      capacity: 30,
      description: 'Introduction to machine learning algorithms',
      isEnrolled: false,
    },
  ];

  const handleEnroll = (code: string) => {
    if (!enrolledCourses.includes(code)) {
      setEnrolledCourses([...enrolledCourses, code]);
    }
  };

  const handleUnenroll = (code: string) => {
    setEnrolledCourses(enrolledCourses.filter((c) => c !== code));
  };

  const filteredCourses = allCourses.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.code.toLowerCase().includes(searchTerm.toLowerCase());

    if (selectedFilter === 'enrolled') {
      return matchesSearch && enrolledCourses.includes(course.code);
    } else if (selectedFilter === 'available') {
      return matchesSearch && !enrolledCourses.includes(course.code);
    }
    return matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Courses</h1>
        <p className="text-gray-600 mt-1">Explore and enroll in courses for this semester</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search courses by name or code..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex items-center space-x-2">
          <Filter size={20} className="text-gray-600" />
          <select
            value={selectedFilter}
            onChange={(e) => setSelectedFilter(e.target.value as any)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Courses</option>
            <option value="enrolled">Enrolled</option>
            <option value="available">Available</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map((course) => (
          <div
            key={course.code}
            className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-lg hover:border-blue-200 transition-all p-6 flex flex-col"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <span className="text-xs font-bold text-blue-700 bg-blue-100 px-2 py-1 rounded">
                  {course.code}
                </span>
                <h3 className="text-lg font-bold text-gray-900 mt-2">{course.title}</h3>
              </div>
              {enrolledCourses.includes(course.code) && (
                <div className="bg-green-100 rounded-full p-1">
                  <Check className="text-green-700" size={16} />
                </div>
              )}
            </div>

            <p className="text-sm text-gray-600 mb-4">{course.description}</p>

            <div className="space-y-2 mb-4 flex-1">
              <div className="flex items-center text-sm text-gray-700">
                <Award size={16} className="text-gray-400 mr-2" />
                <span>{course.credits} Credits</span>
              </div>
              <div className="flex items-center text-sm text-gray-700">
                <Clock size={16} className="text-gray-400 mr-2" />
                <span>{course.schedule}</span>
              </div>
              <div className="flex items-center text-sm text-gray-700">
                <Users size={16} className="text-gray-400 mr-2" />
                <span>
                  {course.enrolled}/{course.capacity} enrolled
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-1.5">
                <div
                  className="bg-blue-600 h-1.5 rounded-full"
                  style={{ width: `${(course.enrolled / course.capacity) * 100}%` }}
                ></div>
              </div>
            </div>

            <div className="mb-3 p-2 bg-gray-50 rounded-lg">
              <p className="text-xs text-gray-600">
                <span className="font-semibold">Instructor:</span> {course.instructor}
              </p>
              <p className="text-xs text-gray-600">
                <span className="font-semibold">Room:</span> {course.room}
              </p>
            </div>

            {enrolledCourses.includes(course.code) ? (
              <button
                onClick={() => handleUnenroll(course.code)}
                className="w-full py-2 px-4 bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold rounded-lg transition-colors"
              >
                Unenroll
              </button>
            ) : (
              <button
                onClick={() => handleEnroll(course.code)}
                disabled={course.enrolled >= course.capacity}
                className={`w-full py-2 px-4 font-semibold rounded-lg transition-colors ${
                  course.enrolled >= course.capacity
                    ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                }`}
              >
                {course.enrolled >= course.capacity ? 'Course Full' : 'Enroll'}
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Enrolled Courses Summary</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-gray-600">Total Enrolled</p>
            <p className="text-3xl font-bold text-blue-700 mt-1">{enrolledCourses.length}</p>
          </div>
          <div className="p-4 bg-teal-50 rounded-lg">
            <p className="text-sm text-gray-600">Total Credits</p>
            <p className="text-3xl font-bold text-teal-700 mt-1">
              {allCourses
                .filter((c) => enrolledCourses.includes(c.code))
                .reduce((sum, c) => sum + c.credits, 0)}
            </p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg">
            <p className="text-sm text-gray-600">Classes/Week</p>
            <p className="text-3xl font-bold text-green-700 mt-1">
              {enrolledCourses.length * 3}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
