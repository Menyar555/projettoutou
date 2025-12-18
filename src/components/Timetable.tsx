export default function Timetable() {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const timeSlots = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'];

  const schedule = {
    Monday: [
      { time: '09:00', subject: 'Data Structures', room: 'Room 301', color: 'bg-blue-100 text-blue-700 border-blue-300' },
      { time: '11:00', subject: 'Web Development', room: 'Lab 105', color: 'bg-teal-100 text-teal-700 border-teal-300' },
      { time: '14:00', subject: 'Database Systems', room: 'Room 204', color: 'bg-green-100 text-green-700 border-green-300' },
    ],
    Tuesday: [
      { time: '10:00', subject: 'Algorithms', room: 'Room 402', color: 'bg-cyan-100 text-cyan-700 border-cyan-300' },
      { time: '13:00', subject: 'Software Engineering', room: 'Room 305', color: 'bg-indigo-100 text-indigo-700 border-indigo-300' },
    ],
    Wednesday: [
      { time: '09:00', subject: 'Data Structures', room: 'Room 301', color: 'bg-blue-100 text-blue-700 border-blue-300' },
      { time: '15:00', subject: 'Machine Learning', room: 'Lab 201', color: 'bg-emerald-100 text-emerald-700 border-emerald-300' },
    ],
    Thursday: [
      { time: '10:00', subject: 'Algorithms', room: 'Room 402', color: 'bg-cyan-100 text-cyan-700 border-cyan-300' },
      { time: '14:00', subject: 'Database Systems', room: 'Room 204', color: 'bg-green-100 text-green-700 border-green-300' },
    ],
    Friday: [
      { time: '11:00', subject: 'Web Development', room: 'Lab 105', color: 'bg-teal-100 text-teal-700 border-teal-300' },
      { time: '13:00', subject: 'Software Engineering', room: 'Room 305', color: 'bg-indigo-100 text-indigo-700 border-indigo-300' },
    ],
  };

  const getClassForTimeSlot = (day: string, time: string) => {
    const daySchedule = schedule[day as keyof typeof schedule];
    return daySchedule?.find((cls) => cls.time === time);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Weekly Timetable</h1>
        <p className="text-gray-600 mt-1">Your class schedule for this week</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 w-24">Time</th>
                {days.map((day) => (
                  <th key={day} className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    {day}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {timeSlots.map((time) => (
                <tr key={time} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-4 py-4 text-sm font-medium text-gray-600">{time}</td>
                  {days.map((day) => {
                    const classItem = getClassForTimeSlot(day, time);
                    return (
                      <td key={`${day}-${time}`} className="px-4 py-4">
                        {classItem ? (
                          <div className={`p-3 rounded-lg border-l-4 ${classItem.color}`}>
                            <div className="font-semibold text-sm">{classItem.subject}</div>
                            <div className="text-xs mt-1 opacity-80">{classItem.room}</div>
                          </div>
                        ) : (
                          <div className="h-16"></div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-900 mb-2">Total Classes</h3>
          <p className="text-3xl font-bold text-blue-700">18</p>
          <p className="text-sm text-gray-600 mt-1">per week</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-900 mb-2">Active Courses</h3>
          <p className="text-3xl font-bold text-teal-700">6</p>
          <p className="text-sm text-gray-600 mt-1">this semester</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-900 mb-2">Study Hours</h3>
          <p className="text-3xl font-bold text-green-700">24</p>
          <p className="text-sm text-gray-600 mt-1">per week</p>
        </div>
      </div>
    </div>
  );
}
