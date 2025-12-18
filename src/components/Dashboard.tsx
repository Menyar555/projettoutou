import { BookOpen, Clock, Award, Calendar, TrendingUp, Zap, Target } from 'lucide-react';

export default function Dashboard() {
  const stats = [
    { label: 'Current GPA', value: '3.78', icon: Award, color: 'from-blue-600 to-blue-500' },
    { label: 'Classes Today', value: '4', icon: Calendar, color: 'from-teal-600 to-teal-500' },
    { label: 'Study Hours', value: '24', icon: Clock, color: 'from-green-600 to-green-500' },
    { label: 'Active Courses', value: '6', icon: BookOpen, color: 'from-cyan-600 to-cyan-500' },
  ];

  const upcomingClasses = [
    { subject: 'Data Structures', time: '09:00 AM', room: 'Room 301', instructor: 'Dr. Smith' },
    { subject: 'Web Development', time: '11:00 AM', room: 'Lab 105', instructor: 'Prof. Johnson' },
    { subject: 'Database Systems', time: '02:00 PM', room: 'Room 204', instructor: 'Dr. Williams' },
  ];

  const assignments = [
    { title: 'Algorithm Analysis Report', course: 'Data Structures', due: 'Due Tomorrow', status: 'urgent' },
    { title: 'React Project', course: 'Web Development', due: 'Due in 3 days', status: 'medium' },
    { title: 'SQL Queries Practice', course: 'Database Systems', due: 'Due in 5 days', status: 'normal' },
  ];

  const goals = [
    { title: 'Complete Web Dev Project', progress: 65, daysLeft: 3 },
    { title: 'Prepare for DB Midterm', progress: 45, daysLeft: 7 },
    { title: 'Reach 25 Study Hours', progress: 96, daysLeft: 1 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Welcome back, John!</h1>
          <p className="text-gray-600 mt-1">Here's your academic dashboard for today</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="group bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:border-blue-200 transition-all duration-300 cursor-pointer transform hover:scale-105">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2 group-hover:text-blue-700 transition-colors">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-lg flex items-center justify-center shadow-md group-hover:shadow-xl transition-shadow`}>
                  <Icon className="text-white" size={24} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Today's Classes</h2>
            <div className="space-y-3">
              {upcomingClasses.map((cls, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg hover:from-blue-50 hover:to-teal-50 transition-all border-l-4 border-blue-500">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{cls.subject}</h3>
                    <p className="text-sm text-gray-600">{cls.instructor}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-blue-700">{cls.time}</p>
                    <p className="text-sm text-gray-600">{cls.room}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Upcoming Assignments</h2>
            <div className="space-y-3">
              {assignments.map((assignment, index) => (
                <div key={index} className="p-4 bg-gradient-to-r from-gray-50 to-orange-50 rounded-lg hover:from-orange-50 hover:to-yellow-50 transition-all border-l-4 border-orange-500">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{assignment.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">{assignment.course}</p>
                    </div>
                    <span
                      className={`text-xs font-medium px-3 py-1.5 rounded-full whitespace-nowrap ${
                        assignment.status === 'urgent'
                          ? 'bg-red-100 text-red-700'
                          : assignment.status === 'medium'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-green-100 text-green-700'
                      }`}
                    >
                      {assignment.due}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Target className="text-blue-600" size={24} />
              <h2 className="text-xl font-bold text-gray-900">Goals</h2>
            </div>
            <div className="space-y-4">
              {goals.map((goal, index) => (
                <div key={index}>
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-sm font-semibold text-gray-900">{goal.title}</h3>
                    <span className="text-xs text-gray-600">{goal.daysLeft}d left</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-blue-600 to-teal-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${goal.progress}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">{goal.progress}% complete</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-teal-500 rounded-xl p-6 text-white shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center space-x-2 mb-3">
              <Zap className="text-yellow-300" size={20} />
              <h3 className="font-bold text-lg">Daily Insight</h3>
            </div>
            <p className="text-sm text-blue-50 leading-relaxed">
              You're on track! Keep up your 15-day study streak by completing today's study goals.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
