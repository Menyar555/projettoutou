import { Mail, Phone, MapPin, BookOpen, Award, Clock, Edit2 } from 'lucide-react';

export default function Profile() {
  const studentInfo = {
    name: 'John Smith',
    email: 'john.smith@university.edu',
    phone: '+1 (555) 123-4567',
    studentId: 'STU-2024-001',
    major: 'Computer Science',
    graduation: 'May 2026',
    gpa: '3.78',
  };

  const skills = [
    'Python',
    'React',
    'JavaScript',
    'SQL',
    'Data Structures',
    'Web Development',
    'Machine Learning',
    'Git',
  ];

  const badges = [
    { name: 'Perfect Attendance', count: 1 },
    { name: 'Dean\'s List', count: 3 },
    { name: 'High Achiever', count: 1 },
    { name: 'Study Streak', count: 50 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
        <p className="text-gray-600 mt-1">Manage your student profile and information</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center space-x-4">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-teal-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-2xl font-bold">JS</span>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{studentInfo.name}</h2>
                  <p className="text-gray-600">{studentInfo.major}</p>
                </div>
              </div>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Edit2 className="text-gray-600" size={20} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-8">
              <div>
                <h3 className="text-sm font-semibold text-gray-600 mb-1">Student ID</h3>
                <p className="text-lg font-bold text-gray-900">{studentInfo.studentId}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-600 mb-1">Current GPA</h3>
                <p className="text-lg font-bold text-blue-700">{studentInfo.gpa}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-600 mb-1">Expected Graduation</h3>
                <p className="text-lg font-bold text-gray-900">{studentInfo.graduation}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-600 mb-1">Status</h3>
                <p className="text-lg font-bold text-green-700">Active</p>
              </div>
            </div>

            <div className="border-t pt-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Contact Information</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Mail className="text-gray-400" size={20} />
                  <div>
                    <p className="text-sm text-gray-600">Email</p>
                    <p className="text-gray-900 font-medium">{studentInfo.email}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="text-gray-400" size={20} />
                  <div>
                    <p className="text-sm text-gray-600">Phone</p>
                    <p className="text-gray-900 font-medium">{studentInfo.phone}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="text-gray-400" size={20} />
                  <div>
                    <p className="text-sm text-gray-600">Location</p>
                    <p className="text-gray-900 font-medium">University Campus</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Achievements</h3>
            <div className="space-y-3">
              {badges.map((badge, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Award className="text-yellow-500" size={18} />
                    <p className="text-sm font-medium text-gray-900">{badge.name}</p>
                  </div>
                  <span className="bg-yellow-100 text-yellow-700 text-xs font-bold px-2 py-1 rounded">
                    x{badge.count}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
