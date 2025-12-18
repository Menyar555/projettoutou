import { TrendingUp, Award, Target, CheckCircle } from 'lucide-react';

export default function Progress() {
  const courses = [
    { name: 'Data Structures', grade: 'A', progress: 85, color: 'bg-blue-600' },
    { name: 'Web Development', grade: 'A-', progress: 78, color: 'bg-teal-600' },
    { name: 'Database Systems', grade: 'B+', progress: 72, color: 'bg-green-600' },
    { name: 'Algorithms', grade: 'A', progress: 88, color: 'bg-cyan-600' },
    { name: 'Software Engineering', grade: 'B+', progress: 75, color: 'bg-emerald-600' },
    { name: 'Machine Learning', grade: 'A-', progress: 80, color: 'bg-blue-500' },
  ];

  const achievements = [
    { title: 'Perfect Attendance', description: 'Attended all classes this month', icon: CheckCircle },
    { title: 'Dean\'s List', description: 'GPA above 3.5 for 3 semesters', icon: Award },
    { title: 'Early Submission', description: 'Submitted 10 assignments early', icon: Target },
    { title: 'Top Performer', description: 'Ranked in top 10% of class', icon: TrendingUp },
  ];

  const semesterGPA = [
    { semester: 'Sem 1', gpa: 3.65 },
    { semester: 'Sem 2', gpa: 3.72 },
    { semester: 'Sem 3', gpa: 3.68 },
    { semester: 'Sem 4', gpa: 3.78 },
  ];

  const maxGPA = 4.0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Academic Progress</h1>
        <p className="text-gray-600 mt-1">Track your performance and achievements</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-blue-600 to-blue-500 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold">Current GPA</h3>
            <Award size={24} />
          </div>
          <p className="text-4xl font-bold">3.78</p>
          <p className="text-blue-100 text-sm mt-1">Out of 4.0</p>
        </div>

        <div className="bg-gradient-to-br from-teal-600 to-teal-500 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold">Credits Earned</h3>
            <CheckCircle size={24} />
          </div>
          <p className="text-4xl font-bold">96</p>
          <p className="text-teal-100 text-sm mt-1">Out of 120 required</p>
        </div>

        <div className="bg-gradient-to-br from-green-600 to-green-500 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold">Completion</h3>
            <Target size={24} />
          </div>
          <p className="text-4xl font-bold">80%</p>
          <p className="text-green-100 text-sm mt-1">Degree progress</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Course Performance</h2>
          <div className="space-y-4">
            {courses.map((course, index) => (
              <div key={index}>
                <div className="flex justify-between items-center mb-2">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{course.name}</h3>
                    <p className="text-sm text-gray-600">Grade: {course.grade}</p>
                  </div>
                  <span className="text-sm font-bold text-gray-700">{course.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`${course.color} h-2 rounded-full transition-all duration-300`}
                    style={{ width: `${course.progress}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">GPA Trend</h2>
            <div className="flex items-end justify-between h-48 space-x-3">
              {semesterGPA.map((sem, index) => (
                <div key={index} className="flex-1 flex flex-col items-center">
                  <div className="w-full bg-gray-100 rounded-t-lg relative" style={{ height: '100%' }}>
                    <div
                      className="bg-gradient-to-t from-blue-600 to-blue-400 w-full rounded-t-lg absolute bottom-0 transition-all duration-300"
                      style={{ height: `${(sem.gpa / maxGPA) * 100}%` }}
                    ></div>
                  </div>
                  <p className="text-xs font-semibold text-gray-700 mt-2">{sem.semester}</p>
                  <p className="text-sm font-bold text-blue-700">{sem.gpa}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Achievements</h2>
            <div className="grid grid-cols-2 gap-3">
              {achievements.map((achievement, index) => {
                const Icon = achievement.icon;
                return (
                  <div key={index} className="p-3 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg border border-gray-200">
                    <Icon className="text-blue-600 mb-2" size={24} />
                    <h3 className="font-semibold text-sm text-gray-900">{achievement.title}</h3>
                    <p className="text-xs text-gray-600 mt-1">{achievement.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
