import { Play, Pause, RotateCcw, BookOpen, Coffee, Target } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function StudyPomodoro() {
  const [sessionType, setSessionType] = useState<'focus' | 'break'>('focus');
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [sessionsCompleted, setSessionsCompleted] = useState(0);
  const [todayStats, setTodayStats] = useState({ sessions: 0, totalMinutes: 0 });
  const [selectedCourse, setSelectedCourse] = useState('');

  const focusDuration = 25 * 60;
  const breakDuration = 5 * 60;
  const longBreakDuration = 15 * 60;

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isRunning) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleSessionComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning]);

  const handleSessionComplete = () => {
    setIsRunning(false);
    if (sessionType === 'focus') {
      setSessionsCompleted((prev) => prev + 1);
      setTodayStats((prev) => ({
        ...prev,
        sessions: prev.sessions + 1,
        totalMinutes: prev.totalMinutes + 25,
      }));
      setSessionType('break');
      setTimeLeft(sessionsCompleted % 4 === 3 ? longBreakDuration : breakDuration);
    } else {
      setSessionType('focus');
      setTimeLeft(focusDuration);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleTimer = () => setIsRunning(!isRunning);
  const reset = () => {
    setIsRunning(false);
    setSessionType('focus');
    setTimeLeft(focusDuration);
  };

  const progress = sessionType === 'focus'
    ? ((focusDuration - timeLeft) / focusDuration) * 100
    : ((breakDuration - timeLeft) / breakDuration) * 100;

  const courses = [
    'Data Structures',
    'Web Development',
    'Database Systems',
    'Algorithms',
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Study Pomodoro</h1>
        <p className="text-gray-600 mt-1">Boost your productivity with focused study sessions</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
            <div className="text-center">
              <div className="mb-6">
                <span className={`text-sm font-bold px-4 py-2 rounded-full ${
                  sessionType === 'focus'
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-green-100 text-green-700'
                }`}>
                  {sessionType === 'focus' ? 'Focus Time' : 'Break Time'}
                </span>
              </div>

              <div className="relative w-48 h-48 mx-auto mb-8">
                <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 200 200">
                  <circle
                    cx="100"
                    cy="100"
                    r="90"
                    fill="none"
                    stroke="#f3f4f6"
                    strokeWidth="8"
                  />
                  <circle
                    cx="100"
                    cy="100"
                    r="90"
                    fill="none"
                    stroke={sessionType === 'focus' ? '#2563eb' : '#10b981'}
                    strokeWidth="8"
                    strokeDasharray={`${565 * (progress / 100)} 565`}
                    className="transition-all duration-300"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-6xl font-bold text-gray-900">{formatTime(timeLeft)}</span>
                </div>
              </div>

              <div className="flex justify-center space-x-4 mb-6">
                <button
                  onClick={toggleTimer}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                    isRunning
                      ? 'bg-red-500 hover:bg-red-600 text-white'
                      : 'bg-blue-600 hover:bg-blue-700 text-white'
                  }`}
                >
                  {isRunning ? (
                    <>
                      <Pause size={20} />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play size={20} />
                      <span>Start</span>
                    </>
                  )}
                </button>
                <button
                  onClick={reset}
                  className="flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold bg-gray-100 hover:bg-gray-200 text-gray-900 transition-all"
                >
                  <RotateCcw size={20} />
                  <span>Reset</span>
                </button>
              </div>

              <div className="p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-gray-700">
                  Sessions completed today: <span className="font-bold text-blue-700">{sessionsCompleted}</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Select Course</h2>
            <select
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
            >
              <option value="">No course selected</option>
              {courses.map((course) => (
                <option key={course} value={course}>
                  {course}
                </option>
              ))}
            </select>
            {selectedCourse && (
              <div className="p-3 bg-blue-50 rounded-lg">
                <p className="text-sm text-gray-700">
                  Studying: <span className="font-bold text-blue-700">{selectedCourse}</span>
                </p>
              </div>
            )}
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Today's Stats</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center space-x-2">
                  <BookOpen className="text-blue-600" size={18} />
                  <span className="text-sm text-gray-700">Sessions</span>
                </div>
                <span className="font-bold text-blue-700">{todayStats.sessions}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-teal-50 rounded-lg">
                <div className="flex items-center space-x-2">
                  <Target className="text-teal-600" size={18} />
                  <span className="text-sm text-gray-700">Study Time</span>
                </div>
                <span className="font-bold text-teal-700">{todayStats.totalMinutes}m</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-teal-500 rounded-xl p-6 text-white">
            <h3 className="font-bold text-lg mb-2">Pro Tips</h3>
            <ul className="space-y-2 text-sm text-blue-50">
              <li>• Stay hydrated during breaks</li>
              <li>• Silence your notifications</li>
              <li>• Take a walk during long breaks</li>
              <li>• Aim for 4 sessions before a long break</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
