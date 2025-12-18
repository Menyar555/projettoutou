import { X, Clock, AlertCircle, CheckCircle, Info } from 'lucide-react';
import { useState } from 'react';

export default function Notifications() {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'alert',
      title: 'Assignment Due Soon',
      message: 'Algorithm Analysis Report is due tomorrow at 11:59 PM',
      time: '10 minutes ago',
      icon: AlertCircle,
    },
    {
      id: 2,
      type: 'success',
      title: 'Grade Posted',
      message: 'Your Data Structures midterm has been graded: A',
      time: '2 hours ago',
      icon: CheckCircle,
    },
    {
      id: 3,
      type: 'info',
      title: 'Class Reminder',
      message: 'Web Development class starts in 30 minutes - Room 105',
      time: '30 minutes ago',
      icon: Info,
    },
    {
      id: 4,
      type: 'alert',
      title: 'Study Goal Achieved',
      message: 'You\'ve completed 25 hours of study this week!',
      time: '1 hour ago',
      icon: CheckCircle,
    },
  ]);

  const removeNotification = (id: number) => {
    setNotifications(notifications.filter((n) => n.id !== id));
  };

  const getIcon = (type: string) => {
    const iconMap: { [key: string]: any } = {
      alert: AlertCircle,
      success: CheckCircle,
      info: Info,
    };
    return iconMap[type] || Info;
  };

  const getColorClasses = (type: string) => {
    const colorMap: { [key: string]: string } = {
      alert: 'border-red-200 bg-red-50',
      success: 'border-green-200 bg-green-50',
      info: 'border-blue-200 bg-blue-50',
    };
    return colorMap[type] || 'border-blue-200 bg-blue-50';
  };

  const getIconColor = (type: string) => {
    const colorMap: { [key: string]: string } = {
      alert: 'text-red-600',
      success: 'text-green-600',
      info: 'text-blue-600',
    };
    return colorMap[type] || 'text-blue-600';
  };

  return (
    <div className="space-y-3 max-h-96 overflow-y-auto">
      {notifications.length === 0 ? (
        <div className="text-center py-8">
          <Info className="mx-auto text-gray-400 mb-2" size={32} />
          <p className="text-gray-600">No notifications</p>
        </div>
      ) : (
        notifications.map((notif) => {
          const Icon = getIcon(notif.type);
          return (
            <div
              key={notif.id}
              className={`border-l-4 rounded-lg p-4 ${getColorClasses(notif.type)} flex items-start justify-between hover:shadow-md transition-shadow`}
            >
              <div className="flex items-start space-x-3 flex-1">
                <Icon className={`${getIconColor(notif.type)} flex-shrink-0 mt-0.5`} size={18} />
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{notif.title}</h3>
                  <p className="text-sm text-gray-700 mt-1">{notif.message}</p>
                  <div className="flex items-center space-x-1 mt-2 text-xs text-gray-500">
                    <Clock size={12} />
                    <span>{notif.time}</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => removeNotification(notif.id)}
                className="text-gray-400 hover:text-gray-600 flex-shrink-0 ml-2"
              >
                <X size={18} />
              </button>
            </div>
          );
        })
      )}
    </div>
  );
}
