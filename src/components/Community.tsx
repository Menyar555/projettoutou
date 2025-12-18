import { MessageCircle, Users, Plus, Send, Heart, Share2, Search } from 'lucide-react';
import { useState } from 'react';

export default function Community() {
  const [selectedGroup, setSelectedGroup] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateGroup, setShowCreateGroup] = useState(false);

  const groups = [
    {
      id: '1',
      name: 'Data Structures Study Group',
      course: 'CS201',
      members: 24,
      description: 'Discussion and help with data structures concepts',
      messages: 156,
      lastActivity: '2 hours ago',
      avatar: '📚',
    },
    {
      id: '2',
      name: 'Web Dev Project Collaboration',
      course: 'CS202',
      members: 18,
      description: 'Share code, tips, and project ideas',
      messages: 342,
      lastActivity: '30 minutes ago',
      avatar: '💻',
    },
    {
      id: '3',
      name: 'Database Experts',
      course: 'CS203',
      members: 15,
      description: 'Advanced SQL and database design discussions',
      messages: 89,
      lastActivity: '4 hours ago',
      avatar: '🗄️',
    },
    {
      id: '4',
      name: 'Algorithm Problem Solving',
      course: 'CS204',
      members: 32,
      description: 'LeetCode and coding challenges',
      messages: 521,
      lastActivity: '1 hour ago',
      avatar: '🧮',
    },
  ];

  const currentGroupMessages = [
    {
      id: '1',
      author: 'Sarah Chen',
      content: 'Hey everyone! How did you approach the binary tree problem?',
      timestamp: '10:30 AM',
      likes: 5,
      replies: 3,
    },
    {
      id: '2',
      author: 'John Smith',
      content: 'I used a recursive approach with DFS traversal. Much simpler!',
      timestamp: '10:45 AM',
      likes: 8,
      replies: 2,
    },
    {
      id: '3',
      author: 'Mike Johnson',
      content: 'Agreed! Recursion is elegant here. Who wants to share their solution?',
      timestamp: '11:00 AM',
      likes: 12,
      replies: 5,
    },
  ];

  const filteredGroups = groups.filter((group) =>
    group.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    group.course.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const currentGroup = groups.find((g) => g.id === selectedGroup);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Community</h1>
        <p className="text-gray-600 mt-1">Join study groups and collaborate with peers</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900">Study Groups</h2>
              <button
                onClick={() => setShowCreateGroup(!showCreateGroup)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Plus size={20} className="text-blue-600" />
              </button>
            </div>

            {showCreateGroup && (
              <div className="mb-4 p-4 bg-blue-50 rounded-lg">
                <input
                  type="text"
                  placeholder="Group name"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <textarea
                  placeholder="Description"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={2}
                />
                <button className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold">
                  Create Group
                </button>
              </div>
            )}

            <div className="mb-4 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input
                type="text"
                placeholder="Search groups..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
            </div>

            <div className="space-y-2 max-h-96 overflow-y-auto">
              {filteredGroups.map((group) => (
                <button
                  key={group.id}
                  onClick={() => setSelectedGroup(group.id)}
                  className={`w-full text-left p-3 rounded-lg transition-all ${
                    selectedGroup === group.id
                      ? 'bg-blue-100 border-l-4 border-blue-600'
                      : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <span className="text-2xl">{group.avatar}</span>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-900 truncate">{group.name}</p>
                      <p className="text-xs text-gray-600">{group.members} members</p>
                      <p className="text-xs text-gray-500 mt-1">{group.lastActivity}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          {selectedGroup ? (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col h-[600px]">
              <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-teal-50">
                <h3 className="text-lg font-bold text-gray-900">{currentGroup?.name}</h3>
                <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <Users size={16} />
                    <span>{currentGroup?.members} members</span>
                  </div>
                  <span>•</span>
                  <span>{currentGroup?.messages} messages</span>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {currentGroupMessages.map((message) => (
                  <div
                    key={message.id}
                    className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-semibold text-gray-900">{message.author}</p>
                        <p className="text-sm text-gray-700 mt-2">{message.content}</p>
                      </div>
                      <span className="text-xs text-gray-500">{message.timestamp}</span>
                    </div>
                    <div className="flex items-center space-x-4 mt-3">
                      <button className="flex items-center space-x-1 text-sm text-gray-600 hover:text-red-500">
                        <Heart size={16} />
                        <span>{message.likes}</span>
                      </button>
                      <button className="flex items-center space-x-1 text-sm text-gray-600 hover:text-blue-500">
                        <MessageCircle size={16} />
                        <span>{message.replies}</span>
                      </button>
                      <button className="flex items-center space-x-1 text-sm text-gray-600 hover:text-blue-500">
                        <Share2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 border-t border-gray-200">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Write a message..."
                    className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center space-x-2">
                    <Send size={18} />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 flex items-center justify-center h-[600px]">
              <div className="text-center">
                <MessageCircle className="mx-auto text-gray-400 mb-4" size={48} />
                <p className="text-gray-600 text-lg">Select a group to start chatting</p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Popular Topics</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { tag: '#algorithms', count: 256 },
            { tag: '#webdev', count: 189 },
            { tag: '#database', count: 142 },
            { tag: '#projects', count: 203 },
          ].map((topic) => (
            <div key={topic.tag} className="p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors cursor-pointer">
              <p className="font-semibold text-blue-700">{topic.tag}</p>
              <p className="text-sm text-gray-600 mt-1">{topic.count} discussions</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
