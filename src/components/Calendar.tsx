import { ChevronLeft, ChevronRight, AlertCircle, CheckCircle, BookOpen } from 'lucide-react';
import { useState } from 'react';

export default function Calendar() {
  const [currentMonth, setCurrentMonth] = useState(new Date(2024, 11)); // December 2024

  const events = {
    5: [{ title: 'Data Structures Exam', type: 'exam', color: 'bg-red-100 text-red-700' }],
    10: [{ title: 'Web Dev Project Due', type: 'assignment', color: 'bg-yellow-100 text-yellow-700' }],
    15: [{ title: 'DB Systems Midterm', type: 'exam', color: 'bg-red-100 text-red-700' }],
    20: [{ title: 'Algorithm Paper Due', type: 'assignment', color: 'bg-yellow-100 text-yellow-700' }],
    25: [{ title: 'Winter Break Starts', type: 'event', color: 'bg-blue-100 text-blue-700' }],
  };

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDay = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const daysInMonth = getDaysInMonth(currentMonth);
  const firstDay = getFirstDay(currentMonth);
  const days = [];

  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];

  const previousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Academic Calendar</h1>
        <p className="text-gray-600 mt-1">View assignments, exams, and important dates</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
              </h2>
              <div className="flex space-x-2">
                <button
                  onClick={previousMonth}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={nextMonth}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-2 mb-4">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                <div key={day} className="text-center font-bold text-gray-600 py-2">
                  {day}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-2">
              {days.map((day, index) => (
                <div
                  key={index}
                  className={`aspect-square p-2 rounded-lg border ${
                    day === null
                      ? 'bg-gray-50 border-transparent'
                      : 'bg-white border-gray-200 hover:border-blue-400 transition-colors cursor-pointer'
                  }`}
                >
                  {day && (
                    <div>
                      <div className="text-sm font-semibold text-gray-900 mb-1">{day}</div>
                      {events[day as keyof typeof events] && (
                        <div className="space-y-1">
                          {events[day as keyof typeof events].map((event, idx) => (
                            <div
                              key={idx}
                              className={`text-xs font-medium px-1.5 py-0.5 rounded ${event.color} truncate`}
                            >
                              {event.title}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Upcoming Events</h3>
            <div className="space-y-3">
              {[
                {
                  date: 'Dec 5',
                  title: 'Data Structures Exam',
                  type: 'exam',
                  icon: AlertCircle,
                  color: 'text-red-600',
                },
                {
                  date: 'Dec 10',
                  title: 'Web Dev Project Due',
                  type: 'assignment',
                  icon: BookOpen,
                  color: 'text-yellow-600',
                },
                {
                  date: 'Dec 15',
                  title: 'DB Systems Midterm',
                  type: 'exam',
                  icon: AlertCircle,
                  color: 'text-red-600',
                },
              ].map((event, index) => {
                const Icon = event.icon;
                return (
                  <div key={index} className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="flex items-start space-x-2">
                      <Icon className={`${event.color} flex-shrink-0 mt-0.5`} size={16} />
                      <div className="flex-1">
                        <p className="text-xs font-semibold text-gray-600">{event.date}</p>
                        <p className="font-medium text-gray-900 text-sm mt-0.5">{event.title}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-teal-500 rounded-xl p-6 text-white">
            <h3 className="font-bold text-lg mb-2">Study Tips</h3>
            <ul className="space-y-2 text-sm text-blue-50">
              <li>• Start exam prep 2 weeks early</li>
              <li>• Review notes daily</li>
              <li>• Join study groups</li>
              <li>• Take breaks every 50 mins</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
