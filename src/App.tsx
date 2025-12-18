import { useState } from 'react';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import Timetable from './components/Timetable';
import CampusMap from './components/CampusMap';
import Progress from './components/Progress';
import Chatbot from './components/Chatbot';
import Profile from './components/Profile';
import Settings from './components/Settings';
import Calendar from './components/Calendar';
import Analytics from './components/Analytics';
import StudyPomodoro from './components/StudyPomodoro';
import Courses from './components/Courses';
import Exams from './components/Exams';
import Library from './components/Library';
import Community from './components/Community';
import Events from './components/Events';
import EnhancedCampusMap from './components/EnhancedCampusMap';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'timetable':
        return <Timetable />;
      case 'calendar':
        return <Calendar />;
      case 'map':
        return <CampusMap />;
      case 'progress':
        return <Progress />;
      case 'analytics':
        return <Analytics />;
      case 'chatbot':
        return <Chatbot />;
      case 'profile':
        return <Profile />;
      case 'settings':
        return <Settings />;
      case 'pomodoro':
        return <StudyPomodoro />;
      case 'courses':
        return <Courses />;
      case 'exams':
        return <Exams />;
      case 'library':
        return <Library />;
      case 'community':
        return <Community />;
      case 'events':
        return <Events />;
      case 'enhanced-map':
        return <EnhancedCampusMap />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderPage()}
      </main>
    </div>
  );
}

export default App;
