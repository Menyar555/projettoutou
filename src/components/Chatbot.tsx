import { Send, Bot, User } from 'lucide-react';
import { useState } from 'react';

export default function Chatbot() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm your Smart Campus Assistant. How can I help you today?",
      sender: 'bot',
      time: '10:00 AM',
    },
    {
      id: 2,
      text: "What are the library hours today?",
      sender: 'user',
      time: '10:01 AM',
    },
    {
      id: 3,
      text: "The Main Library is open today from 7:00 AM to 10:00 PM. Would you like directions to the library?",
      sender: 'bot',
      time: '10:01 AM',
    },
  ]);

  const [inputText, setInputText] = useState('');

  const quickActions = [
    'Find a classroom',
    'Check assignment deadlines',
    'Library hours',
    'Cafeteria menu',
    'Study room booking',
    'Campus events',
  ];

  const handleSend = () => {
    if (inputText.trim()) {
      const newMessage = {
        id: messages.length + 1,
        text: inputText,
        sender: 'user',
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages([...messages, newMessage]);
      setInputText('');

      setTimeout(() => {
        const botResponse = {
          id: messages.length + 2,
          text: "I'm processing your request. This is a demo interface showing how the chatbot would respond to your queries.",
          sender: 'bot',
          time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        };
        setMessages((prev) => [...prev, botResponse]);
      }, 1000);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Campus Assistant</h1>
        <p className="text-gray-600 mt-1">Get instant answers to your campus-related questions</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col h-[600px]">
            <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-blue-600 to-teal-500 rounded-t-xl">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                  <Bot className="text-blue-600" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Smart Campus Assistant</h3>
                  <p className="text-xs text-blue-100">Online - Ready to help</p>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex items-start space-x-2 max-w-[80%]`}>
                    {message.sender === 'bot' && (
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-teal-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <Bot className="text-white" size={16} />
                      </div>
                    )}
                    <div>
                      <div
                        className={`p-3 rounded-lg ${
                          message.sender === 'user'
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 text-gray-900'
                        }`}
                      >
                        <p className="text-sm">{message.text}</p>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{message.time}</p>
                    </div>
                    {message.sender === 'user' && (
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-teal-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <User className="text-white" size={16} />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 border-t border-gray-200">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  onClick={handleSend}
                  className="bg-gradient-to-r from-blue-600 to-teal-500 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-teal-600 transition-all flex items-center space-x-2"
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
            <div className="space-y-2">
              {quickActions.map((action, index) => (
                <button
                  key={index}
                  onClick={() => setInputText(action)}
                  className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors text-sm font-medium text-gray-700"
                >
                  {action}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-teal-500 rounded-xl p-6 text-white">
            <h3 className="font-bold text-lg mb-2">How I Can Help</h3>
            <ul className="space-y-2 text-sm text-blue-50">
              <li>• Find campus locations</li>
              <li>• Check class schedules</li>
              <li>• View assignment deadlines</li>
              <li>• Get facility information</li>
              <li>• Answer academic questions</li>
              <li>• Provide campus updates</li>
            </ul>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-semibold text-gray-900 mb-2">Response Time</h3>
            <p className="text-sm text-gray-600">Typically within seconds</p>
            <div className="mt-3 flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-green-700 font-medium">Active</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
