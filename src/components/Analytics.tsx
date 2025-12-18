import { BarChart3, TrendingUp, Clock, Flame, Target, Award } from 'lucide-react';

export default function Analytics() {
  const studyStats = [
    { label: 'Week Study Hours', value: '24', trend: '+3', icon: Clock, color: 'from-blue-600 to-blue-500' },
    { label: 'Study Streak', value: '15', trend: 'days', icon: Flame, color: 'from-red-600 to-red-500' },
    { label: 'Goals Met', value: '92%', trend: '+5%', icon: Target, color: 'from-green-600 to-green-500' },
    { label: 'Avg Score', value: '87%', trend: '+2%', icon: Award, color: 'from-purple-600 to-purple-500' },
  ];

  const courseStats = [
    { name: 'Data Structures', hours: 12, target: 10, color: 'bg-blue-600' },
    { name: 'Web Development', hours: 8, target: 8, color: 'bg-teal-600' },
    { name: 'Database Systems', hours: 3, target: 6, color: 'bg-green-600' },
    { name: 'Algorithms', hours: 5, target: 5, color: 'bg-cyan-600' },
  ];

  const weeklyData = [
    { day: 'Mon', hours: 4 },
    { day: 'Tue', hours: 3.5 },
    { day: 'Wed', hours: 4.5 },
    { day: 'Thu', hours: 3 },
    { day: 'Fri', hours: 4 },
    { day: 'Sat', hours: 3 },
    { day: 'Sun', hours: 2 },
  ];

  const maxHours = 5;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Study Analytics</h1>
        <p className="text-gray-600 mt-1">Track your learning progress and productivity</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {studyStats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-lg flex items-center justify-center`}>
                  <Icon className="text-white" size={20} />
                </div>
                <span className="text-xs font-bold text-green-700">{stat.trend}</span>
              </div>
              <p className="text-sm text-gray-600">{stat.label}</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Weekly Study Hours</h2>
          <div className="flex items-end justify-between h-64 space-x-3">
            {weeklyData.map((day, index) => (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div className="w-full bg-gray-100 rounded-t-lg relative mb-2" style={{ height: '160px' }}>
                  <div
                    className="bg-gradient-to-t from-blue-600 to-blue-400 w-full rounded-t-lg absolute bottom-0 transition-all duration-300 hover:shadow-lg"
                    style={{ height: `${(day.hours / maxHours) * 100}%` }}
                  ></div>
                </div>
                <p className="text-sm font-semibold text-gray-700">{day.day}</p>
                <p className="text-xs text-gray-600">{day.hours}h</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Study by Course</h2>
          <div className="space-y-4">
            {courseStats.map((course, index) => (
              <div key={index}>
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-semibold text-gray-900">{course.name}</h3>
                  <div className="text-right">
                    <p className="text-sm font-bold text-gray-700">{course.hours}h</p>
                    <p className="text-xs text-gray-600">goal: {course.target}h</p>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`${course.color} h-2 rounded-full transition-all duration-300`}
                    style={{ width: `${Math.min((course.hours / course.target) * 100, 100)}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Performance Insights</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              title: 'Best Study Time',
              value: '2:00 PM - 4:00 PM',
              description: 'You study most effectively in the afternoon',
            },
            {
              title: 'Most Active Course',
              value: 'Data Structures',
              description: 'You spent 50% of study time on this course',
            },
            {
              title: 'Study Efficiency',
              value: '8.5/10',
              description: 'Your productivity score this week',
            },
            {
              title: 'Recommended Focus',
              value: 'Database Systems',
              description: 'You\'re behind on your study goal for this course',
            },
          ].map((insight, index) => (
            <div key={index} className="p-4 bg-gradient-to-br from-blue-50 to-teal-50 rounded-lg border border-blue-100">
              <p className="text-sm text-gray-600">{insight.title}</p>
              <p className="text-xl font-bold text-gray-900 mt-1">{insight.value}</p>
              <p className="text-xs text-gray-600 mt-2">{insight.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
