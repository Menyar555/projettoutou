import { BarChart3, CheckCircle, Clock, AlertCircle, BookOpen, Trophy } from 'lucide-react';
import { useState } from 'react';

export default function Exams() {
  const [selectedExam, setSelectedExam] = useState<string | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<{ [key: number]: string }>({});
  const [testStarted, setTestStarted] = useState(false);

  const exams = [
    {
      id: '1',
      title: 'Data Structures Midterm',
      course: 'CS201',
      date: '2024-12-15',
      duration: 60,
      score: 87,
      passed: true,
      status: 'completed',
    },
    {
      id: '2',
      title: 'Web Development Quiz 1',
      course: 'CS202',
      date: '2024-12-18',
      duration: 30,
      score: null,
      passed: null,
      status: 'available',
    },
    {
      id: '3',
      title: 'Database Systems Final',
      course: 'CS203',
      date: '2024-12-20',
      duration: 120,
      score: null,
      passed: null,
      status: 'upcoming',
    },
  ];

  const quizQuestions = [
    {
      question: 'What is the time complexity of binary search?',
      options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'],
      correct: 1,
    },
    {
      question: 'Which data structure is best for implementing a stack?',
      options: ['Array', 'Queue', 'Linked List', 'Tree'],
      correct: 2,
    },
    {
      question: 'What does FIFO stand for?',
      options: [
        'First In First Out',
        'First In Front Out',
        'Forward In Front Output',
        'Function Input Function Output',
      ],
      correct: 0,
    },
  ];

  const handleStartTest = (examId: string) => {
    setSelectedExam(examId);
    setTestStarted(true);
    setCurrentQuestion(0);
    setAnswers({});
  };

  const handleAnswerSelect = (optionIndex: number) => {
    setAnswers({
      ...answers,
      [currentQuestion]: optionIndex.toString(),
    });
  };

  const handleNextQuestion = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmitTest = () => {
    const score = Object.entries(answers).filter(
      ([key, val]) => parseInt(val) === quizQuestions[parseInt(key)].correct
    ).length;
    alert(`Test submitted! Score: ${score}/${quizQuestions.length}`);
    setTestStarted(false);
    setSelectedExam(null);
  };

  if (testStarted && selectedExam) {
    const question = quizQuestions[currentQuestion];
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Web Development Quiz 1</h1>
          <p className="text-gray-600 mt-1">Question {currentQuestion + 1} of {quizQuestions.length}</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
          <div className="mb-8">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all"
                style={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
              ></div>
            </div>
            <p className="text-sm text-gray-600 mt-2">
              Progress: {currentQuestion + 1}/{quizQuestions.length}
            </p>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">{question.question}</h2>

          <div className="space-y-3 mb-8">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                  answers[currentQuestion] === index.toString()
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      answers[currentQuestion] === index.toString()
                        ? 'border-blue-500 bg-blue-500'
                        : 'border-gray-300'
                    }`}
                  >
                    {answers[currentQuestion] === index.toString() && (
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    )}
                  </div>
                  <span className="font-medium text-gray-900">{option}</span>
                </div>
              </button>
            ))}
          </div>

          <div className="flex justify-between">
            <button
              onClick={handlePreviousQuestion}
              disabled={currentQuestion === 0}
              className="px-6 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
            >
              Previous
            </button>
            {currentQuestion === quizQuestions.length - 1 ? (
              <button
                onClick={handleSubmitTest}
                className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold"
              >
                Submit Test
              </button>
            ) : (
              <button
                onClick={handleNextQuestion}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold"
              >
                Next
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Exams & Quizzes</h1>
        <p className="text-gray-600 mt-1">View and take your exams</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-2">
            <Trophy className="text-yellow-500" size={24} />
            <span className="text-xs font-bold text-green-700 bg-green-100 px-2 py-1 rounded">
              Passed
            </span>
          </div>
          <p className="text-sm text-gray-600">Completed</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">1</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-2">
            <Clock className="text-blue-500" size={24} />
            <span className="text-xs font-bold text-blue-700 bg-blue-100 px-2 py-1 rounded">
              Available
            </span>
          </div>
          <p className="text-sm text-gray-600">Ready to Take</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">1</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-2">
            <AlertCircle className="text-orange-500" size={24} />
            <span className="text-xs font-bold text-orange-700 bg-orange-100 px-2 py-1 rounded">
              Upcoming
            </span>
          </div>
          <p className="text-sm text-gray-600">Scheduled</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">1</p>
        </div>
      </div>

      <div className="space-y-4">
        {exams.map((exam) => (
          <div
            key={exam.id}
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-all"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-lg font-bold text-gray-900">{exam.title}</h3>
                  <span
                    className={`text-xs font-bold px-2 py-1 rounded ${
                      exam.status === 'completed'
                        ? 'bg-green-100 text-green-700'
                        : exam.status === 'available'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-orange-100 text-orange-700'
                    }`}
                  >
                    {exam.status.charAt(0).toUpperCase() + exam.status.slice(1)}
                  </span>
                </div>
                <p className="text-sm text-gray-600">{exam.course}</p>
                <div className="flex items-center space-x-4 mt-3 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <Clock size={16} />
                    <span>{exam.duration} minutes</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <BookOpen size={16} />
                    <span>{new Date(exam.date).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                {exam.score !== null ? (
                  <div>
                    <p className="text-3xl font-bold text-blue-700">{exam.score}%</p>
                    <p className="text-sm text-gray-600 mt-1">
                      {exam.passed ? 'Passed' : 'Failed'}
                    </p>
                  </div>
                ) : (
                  <button
                    onClick={() => handleStartTest(exam.id)}
                    disabled={exam.status !== 'available'}
                    className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                      exam.status === 'available'
                        ? 'bg-blue-600 hover:bg-blue-700 text-white'
                        : 'bg-gray-100 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    {exam.status === 'available' ? 'Take Exam' : 'Not Available'}
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Performance Analytics</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p className="text-sm text-gray-600 mb-3">Score Distribution</p>
            <div className="space-y-2">
              {[
                { range: '90-100%', count: 1, color: 'bg-green-500' },
                { range: '80-89%', count: 0, color: 'bg-blue-500' },
                { range: '70-79%', count: 0, color: 'bg-yellow-500' },
                { range: 'Below 70%', count: 0, color: 'bg-red-500' },
              ].map((item) => (
                <div key={item.range} className="flex items-center space-x-3">
                  <span className="text-sm text-gray-600 w-20">{item.range}</span>
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div
                      className={`${item.color} h-2 rounded-full`}
                      style={{ width: `${item.count * 20}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-semibold text-gray-700">{item.count}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-3">Average Score</p>
            <div className="text-5xl font-bold text-blue-700">87%</div>
            <p className="text-sm text-gray-600 mt-2">Based on 1 completed exam</p>
          </div>
        </div>
      </div>
    </div>
  );
}
