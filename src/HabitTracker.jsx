import React, { useState, useEffect } from 'react';
import { CheckCircle2, Circle, Trophy, Star, TrendingUp, Book, Dumbbell, Code, MessageSquare, Target, Flame, Clock, ChevronRight } from 'lucide-react';

const HabitTracker = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [habits, setHabits] = useState({});
  const [englishWords, setEnglishWords] = useState([]);
  const [newWord1, setNewWord1] = useState('');
  const [newWord2, setNewWord2] = useState('');
  const [showCelebration, setShowCelebration] = useState(false);
  const [activeTab, setActiveTab] = useState('today');
  const [editingSchedule, setEditingSchedule] = useState(false);
  const [customSchedule, setCustomSchedule] = useState({});

  const motivationalQuotes = [
    "Small daily improvements are the key to staggering long-term results.",
    "Discipline is choosing between what you want now and what you want most.",
    "Success is the sum of small efforts repeated day in and day out.",
    "Your future is created by what you do today, not tomorrow.",
    "Consistency is what transforms average into excellence.",
    "The expert in anything was once a beginner.",
    "Every day is a chance to get better.",
    "Do not count the days, make the days count.",
    "Your only limit is you.",
    "Progress, not perfection.",
    "Believe in yourself and all that you are.",
    "Start where you are. Use what you have. Do what you can.",
    "The harder you work for something, the greater you will feel when you achieve it.",
    "Dream bigger. Do bigger.",
    "Wake up with determination. Go to bed with satisfaction."
  ];

  const defaultSchedules = {
    weekday: [
      { time: '6:00 - 6:30', task: 'Morning activities', icon: '🌅', category: 'routine' },
      { time: '6:30 - 7:00', task: 'Exercise', icon: '💪', category: 'habit' },
      { time: '7:00 - 8:00', task: 'Get ready & Breakfast', icon: '🍳', category: 'routine' },
      { time: '8:00 - 8:50', task: 'Technical Learning', icon: '📚', category: 'habit' },
      { time: '8:50 - 9:00', task: 'Travel to college', icon: '🚶', category: 'routine' },
      { time: '9:00 - 12:00', task: 'Classes', icon: '🎓', category: 'college' },
      { time: '12:00 - 1:30', task: 'Lunch + Revision', icon: '🍽️', category: 'routine' },
      { time: '1:30 - 4:30', task: 'Classes', icon: '🎓', category: 'college' },
      { time: '4:30 - 5:00', task: 'Break/Relax', icon: '😌', category: 'routine' },
      { time: '5:00 - 7:00', task: 'DSA Problems', icon: '💻', category: 'habit' },
      { time: '7:00 - 7:30', task: 'Free time', icon: '🎮', category: 'routine' },
      { time: '7:30 - 8:30', task: 'Dinner', icon: '🍽️', category: 'routine' },
      { time: '8:30 - 9:00', task: 'English Words + Review', icon: '📖', category: 'habit' },
      { time: '9:00 - 10:00', task: 'Revision/Light study', icon: '📝', category: 'routine' },
      { time: '10:00 - 10:30', task: 'Wind down', icon: '🌙', category: 'routine' },
      { time: '10:30', task: 'Sleep', icon: '😴', category: 'routine' }
    ],
    saturday: [
      { time: '6:00 - 6:30', task: 'Morning activities', icon: '🌅', category: 'routine' },
      { time: '6:30 - 7:00', task: 'Exercise', icon: '💪', category: 'habit' },
      { time: '7:00 - 8:00', task: 'Get ready & Breakfast', icon: '🍳', category: 'routine' },
      { time: '8:00 - 8:50', task: 'Technical Learning', icon: '📚', category: 'habit' },
      { time: '8:50 - 9:00', task: 'Travel to college', icon: '🚶', category: 'routine' },
      { time: '9:00 - 12:00', task: 'Classes', icon: '🎓', category: 'college' },
      { time: '12:00 - 1:00', task: 'Lunch', icon: '🍽️', category: 'routine' },
      { time: '1:30 - 4:00', task: 'DSA Problems', icon: '💻', category: 'habit' },
      { time: '4:00 - 4:15', task: 'JAM Preparation', icon: '🎤', category: 'habit' },
      { time: '4:15 - 4:30', task: 'Speaking Practice', icon: '🗣️', category: 'habit' },
      { time: '4:30 - 5:00', task: 'Free time/Hobbies', icon: '🎨', category: 'routine' },
      { time: '5:00 - 7:30', task: 'DSA', icon: '💻', category: 'habit' },
      { time: '7:30 - 8:30', task: 'Dinner', icon: '🍽️', category: 'routine' },
      { time: '8:30 - 10:00', task: 'LeetCode Biweekly Contest', icon: '🎮', category: 'special' },
      { time: '10:00 - 10:30', task: 'English Words', icon: '📖', category: 'habit' },
      { time: '10:30', task: 'Sleep', icon: '😴', category: 'routine' }
    ],
    sunday: [
      { time: '6:00 - 7:00', task: 'Wake up + Exercise', icon: '💪', category: 'habit' },
      { time: '7:00 - 7:45', task: 'Freshen up & Breakfast', icon: '🍳', category: 'routine' },
      { time: '7:45 - 8:00', task: 'Quick warm-up', icon: '🔥', category: 'routine' },
      { time: '8:00 - 9:30', task: 'LeetCode Weekly Contest', icon: '🎮', category: 'special' },
      { time: '9:30 - 10:30', task: 'Review contest solutions', icon: '📝', category: 'routine' },
      { time: '10:30 - 12:30', task: 'DSA Problems', icon: '💻', category: 'habit' },
      { time: '12:30 - 1:30', task: 'Lunch & Break', icon: '🍽️', category: 'routine' },
      { time: '1:30 - 4:00', task: 'DSA Problems', icon: '💻', category: 'habit' },
      { time: '4:00 - 4:15', task: 'JAM Preparation', icon: '🎤', category: 'habit' },
      { time: '4:15 - 4:30', task: 'Speaking Practice', icon: '🗣️', category: 'habit' },
      { time: '4:30 - 5:00', task: 'Free time/Hobbies', icon: '🎨', category: 'routine' },
      { time: '5:00 - 7:30', task: 'DSA', icon: '💻', category: 'habit' },
      { time: '7:30 - 8:30', task: 'Dinner', icon: '🍽️', category: 'routine' },
      { time: '8:30 - 9:00', task: 'English Words', icon: '📖', category: 'habit' },
      { time: '9:00 - 10:30', task: 'Learn New AI Tool', icon: '🤖', category: 'habit' },
      { time: '10:30', task: 'Sleep', icon: '😴', category: 'routine' }
    ]
  };

  const getDailyQuote = () => {
    const today = new Date().toDateString();
    const seed = today.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return motivationalQuotes[seed % motivationalQuotes.length];
  };

  const getTodayKey = () => new Date().toDateString();
  const getDayOfWeek = () => new Date().getDay();

  const dailyHabits = [
    { id: 'exercise', name: 'Exercise', icon: Dumbbell, color: 'text-red-500' },
    { id: 'learning', name: 'Technical Learning', icon: Code, color: 'text-blue-500' },
    { id: 'dsa', name: 'DSA Problems', icon: Target, color: 'text-purple-500' },
    { id: 'english', name: '2 English Words', icon: Book, color: 'text-green-500' }
  ];

  const weekendHabits = [
    { id: 'jam', name: 'JAM Preparation', icon: MessageSquare, color: 'text-orange-500' },
    { id: 'speaking', name: 'Speaking Practice', icon: MessageSquare, color: 'text-pink-500' }
  ];

  const getCurrentSchedule = () => {
    const day = getDayOfWeek();
    const dateKey = getTodayKey();
    
    if (customSchedule[dateKey]) {
      return customSchedule[dateKey];
    }
    
    if (day === 0) return defaultSchedules.sunday;
    if (day === 6) return defaultSchedules.saturday;
    return defaultSchedules.weekday;
  };

  const updateScheduleBlock = (index, field, value) => {
    const dateKey = getTodayKey();
    const currentSched = getCurrentSchedule();
    const newSchedule = [...currentSched];
    newSchedule[index] = { ...newSchedule[index], [field]: value };
    
    setCustomSchedule({
      ...customSchedule,
      [dateKey]: newSchedule
    });
  };

  const getCurrentTimeBlock = () => {
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();
    const currentTime = currentHour * 60 + currentMinute;
    
    const schedule = getCurrentSchedule();
    
    for (let i = 0; i < schedule.length; i++) {
      const timeStr = schedule[i].time;
      
      if (timeStr.includes(' - ')) {
        const [startTime, endTime] = timeStr.split(' - ');
        const [startHour, startMin] = startTime.split(':').map(Number);
        const [endHour, endMin] = endTime.split(':').map(Number);
        
        const blockStartTime = startHour * 60 + (startMin || 0);
        const blockEndTime = endHour * 60 + (endMin || 0);
        
        if (currentTime >= blockStartTime && currentTime < blockEndTime) {
          return i;
        }
      }
    }
    
    return -1;
  };

  useEffect(() => {
    const savedHabits = localStorage.getItem('habits');
    const savedWords = localStorage.getItem('englishWords');
    const savedDarkMode = localStorage.getItem('darkMode');
    const savedSchedule = localStorage.getItem('customSchedule');
    
    if (savedHabits) setHabits(JSON.parse(savedHabits));
    if (savedWords) setEnglishWords(JSON.parse(savedWords));
    if (savedDarkMode) setDarkMode(JSON.parse(savedDarkMode));
    if (savedSchedule) setCustomSchedule(JSON.parse(savedSchedule));
  }, []);

  useEffect(() => {
    localStorage.setItem('habits', JSON.stringify(habits));
  }, [habits]);

  useEffect(() => {
    localStorage.setItem('englishWords', JSON.stringify(englishWords));
  }, [englishWords]);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('customSchedule', JSON.stringify(customSchedule));
  }, [customSchedule]);

  const toggleHabit = (habitId) => {
    const today = getTodayKey();
    const newHabits = { ...habits };
    
    if (!newHabits[today]) newHabits[today] = {};
    newHabits[today][habitId] = !newHabits[today][habitId];
    
    setHabits(newHabits);
    checkAllComplete(newHabits[today]);
  };

  const addEnglishWords = () => {
    if (newWord1.trim() && newWord2.trim()) {
      const today = getTodayKey();
      const newWords = [...englishWords, { date: today, word1: newWord1, word2: newWord2 }];
      setEnglishWords(newWords);
      setNewWord1('');
      setNewWord2('');
      toggleHabit('english');
    }
  };

  const checkAllComplete = (todayHabits) => {
    const dayOfWeek = getDayOfWeek();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    const requiredHabits = isWeekend ? [...dailyHabits, ...weekendHabits] : dailyHabits;
    const allComplete = requiredHabits.every(h => todayHabits && todayHabits[h.id]);
    
    if (allComplete && !showCelebration) {
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 3000);
    }
  };

  const getStreak = (habitId) => {
    let streak = 0;
    let currentDate = new Date();
    
    while (true) {
      const dateKey = currentDate.toDateString();
      if (habits[dateKey] && habits[dateKey][habitId]) {
        streak++;
        currentDate.setDate(currentDate.getDate() - 1);
      } else {
        break;
      }
    }
    return streak;
  };

  const getStreakBadge = (streak) => {
    if (streak >= 50) return { name: 'Legendary', color: 'text-purple-500', icon: '👑' };
    if (streak >= 21) return { name: 'Gold', color: 'text-yellow-500', icon: '🏆' };
    if (streak >= 7) return { name: 'Silver', color: 'text-gray-400', icon: '🥈' };
    if (streak >= 3) return { name: 'Bronze', color: 'text-orange-600', icon: '🥉' };
    return null;
  };

  const getTotalStars = () => {
    return Object.keys(habits).length;
  };

  const todayHabits = habits[getTodayKey()] || {};
  const dayOfWeek = getDayOfWeek();
  const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
  const isSaturday = dayOfWeek === 6;
  const isSunday = dayOfWeek === 0;

  return (
    <div className={`min-h-screen transition-colors ${darkMode ? 'bg-gray-900 text-white' : 'bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50'}`}>
      <div className="max-w-6xl mx-auto p-4 md:p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              My Growth Journey 🚀
            </h1>
            <p className={`text-sm mt-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`px-4 py-2 rounded-full ${darkMode ? 'bg-yellow-500 text-gray-900' : 'bg-gray-800 text-white'}`}
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
        </div>

        {showCelebration && (
          <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
            <div className="text-6xl animate-bounce">🎉 🎊 ⭐ 🎉 🎊</div>
          </div>
        )}

        <div className="flex space-x-2 mb-6 overflow-x-auto">
          <button
            onClick={() => setActiveTab('today')}
            className={`px-6 py-3 rounded-lg font-semibold transition whitespace-nowrap ${
              activeTab === 'today'
                ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                : darkMode ? 'bg-gray-800 text-gray-300' : 'bg-white text-gray-700'
            }`}
          >
            📋 Today
          </button>
          <button
            onClick={() => setActiveTab('schedule')}
            className={`px-6 py-3 rounded-lg font-semibold transition whitespace-nowrap ${
              activeTab === 'schedule'
                ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                : darkMode ? 'bg-gray-800 text-gray-300' : 'bg-white text-gray-700'
            }`}
          >
            ⏰ Timetable
          </button>
          <button
            onClick={() => setActiveTab('habits')}
            className={`px-6 py-3 rounded-lg font-semibold transition whitespace-nowrap ${
              activeTab === 'habits'
                ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                : darkMode ? 'bg-gray-800 text-gray-300' : 'bg-white text-gray-700'
            }`}
          >
            🔥 Streaks
          </button>
        </div>

        <div className={`p-6 rounded-2xl mb-6 ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
          <p className="text-lg md:text-xl italic text-center">{getDailyQuote()}</p>
        </div>

        {activeTab === 'today' && (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className={`p-4 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg text-center`}>
                <Trophy className="w-8 h-8 mx-auto mb-2 text-yellow-500" />
                <p className="text-2xl font-bold">{getTotalStars()}</p>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Total Days</p>
              </div>
              <div className={`p-4 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg text-center`}>
                <Flame className="w-8 h-8 mx-auto mb-2 text-orange-500" />
                <p className="text-2xl font-bold">{Math.max(0, ...dailyHabits.map(h => getStreak(h.id)))}</p>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Best Streak</p>
              </div>
              <div className={`p-4 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg text-center`}>
                <Star className="w-8 h-8 mx-auto mb-2 text-purple-500" />
                <p className="text-2xl font-bold">{englishWords.length * 2}</p>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Words Learned</p>
              </div>
              <div className={`p-4 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg text-center`}>
                <TrendingUp className="w-8 h-8 mx-auto mb-2 text-green-500" />
                <p className="text-2xl font-bold">
                  {((Object.values(todayHabits).filter(Boolean).length / (isWeekend ? 6 : 4)) * 100).toFixed(0)}%
                </p>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Today</p>
              </div>
            </div>

            <div className={`p-6 rounded-2xl mb-6 ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
              <h2 className="text-2xl font-bold mb-4">Daily Habits 📋</h2>
              <div className="space-y-4">
                {dailyHabits.map(habit => {
                  const Icon = habit.icon;
                  const streak = getStreak(habit.id);
                  const badge = getStreakBadge(streak);
                  
                  return (
                    <div key={habit.id} className={`p-4 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-gray-50'} flex items-center justify-between`}>
                      <div className="flex items-center space-x-4 flex-1">
                        <button onClick={() => toggleHabit(habit.id)} className="focus:outline-none">
                          {todayHabits[habit.id] ? (
                            <CheckCircle2 className="w-8 h-8 text-green-500" />
                          ) : (
                            <Circle className="w-8 h-8 text-gray-400" />
                          )}
                        </button>
                        <Icon className={`w-6 h-6 ${habit.color}`} />
                        <div className="flex-1">
                          <p className="font-semibold">{habit.name}</p>
                          <div className="flex items-center space-x-2 mt-1">
                            <Flame className="w-4 h-4 text-orange-500" />
                            <span className="text-sm">{streak} day streak</span>
                            {badge && <span className="text-lg">{badge.icon}</span>}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {isWeekend && (
              <div className={`p-6 rounded-2xl mb-6 ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
                <h2 className="text-2xl font-bold mb-4">Weekend Special 🎯</h2>
                <div className="space-y-4">
                  {weekendHabits.map(habit => {
                    const Icon = habit.icon;
                    const streak = getStreak(habit.id);
                    
                    return (
                      <div key={habit.id} className={`p-4 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-gray-50'} flex items-center justify-between`}>
                        <div className="flex items-center space-x-4 flex-1">
                          <button onClick={() => toggleHabit(habit.id)} className="focus:outline-none">
                            {todayHabits[habit.id] ? (
                              <CheckCircle2 className="w-8 h-8 text-green-500" />
                            ) : (
                              <Circle className="w-8 h-8 text-gray-400" />
                            )}
                          </button>
                          <Icon className={`w-6 h-6 ${habit.color}`} />
                          <div className="flex-1">
                            <p className="font-semibold">{habit.name}</p>
                            <div className="flex items-center space-x-2 mt-1">
                              <Flame className="w-4 h-4 text-orange-500" />
                              <span className="text-sm">{streak} day streak</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {(isSaturday || isSunday) && (
              <div className={`p-6 rounded-2xl mb-6 ${darkMode ? 'bg-gradient-to-r from-yellow-900 to-orange-900' : 'bg-gradient-to-r from-yellow-100 to-orange-100'} shadow-lg border-2 border-yellow-500`}>
                <h2 className="text-2xl font-bold mb-2">🎮 LeetCode Contest Today!</h2>
                <p className="text-lg">
                  {isSaturday ? '⏰ Tonight: 8:30 PM - 10:00 PM (Biweekly)' : '⏰ This Morning: 8:00 AM - 9:30 AM (Weekly)'}
                </p>
                <p className="text-sm mt-2 opacity-80">Get ready to solve some challenging problems!</p>
              </div>
            )}

            <div className={`p-6 rounded-2xl mb-6 ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
              <h2 className="text-2xl font-bold mb-4">English Words 📚</h2>
              {!todayHabits.english ? (
                <div className="space-y-4">
                  <input
                    type="text"
                    value={newWord1}
                    onChange={(e) => setNewWord1(e.target.value)}
                    placeholder="Word 1"
                    className={`w-full p-3 rounded-lg ${darkMode ? 'bg-gray-700 text-white' : 'bg-gray-50'} focus:outline-none focus:ring-2 focus:ring-blue-500`}
                  />
                  <input
                    type="text"
                    value={newWord2}
                    onChange={(e) => setNewWord2(e.target.value)}
                    placeholder="Word 2"
                    className={`w-full p-3 rounded-lg ${darkMode ? 'bg-gray-700 text-white' : 'bg-gray-50'} focus:outline-none focus:ring-2 focus:ring-blue-500`}
                  />
                  <button
                    onClick={addEnglishWords}
                    className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg font-semibold hover:opacity-90 transition"
                  >
                    Add Today's Words
                  </button>
                </div>
              ) : (
                <div className="text-center py-4">
                  <CheckCircle2 className="w-12 h-12 mx-auto text-green-500 mb-2" />
                  <p className="text-lg font-semibold">Words added for today!</p>
                </div>
              )}
              
              {englishWords.length > 0 && (
                <div className="mt-6">
                  <h3 className="font-semibold mb-3">Recent Words:</h3>
                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {englishWords.slice(-10).reverse().map((entry, idx) => (
                      <div key={idx} className={`p-3 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                        <p className="text-sm opacity-70">{entry.date}</p>
                        <p className="font-semibold">{entry.word1}, {entry.word2}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </>
        )}

        {activeTab === 'schedule' && (
          <div className={`p-6 rounded-2xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Todays Timetable</h2>
              <div className="flex items-center space-x-3">
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {isSunday ? 'Sunday' : isSaturday ? 'Saturday' : 'Weekday'}
                </p>
                <button
                  onClick={() => setEditingSchedule(!editingSchedule)}
                  className={`px-4 py-2 rounded-lg font-semibold ${
                    editingSchedule 
                      ? 'bg-green-500 text-white' 
                      : darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-200 text-gray-700'
                  }`}
                >
                  {editingSchedule ? 'Done ✓' : 'Edit ✏️'}
                </button>
              </div>
            </div>

            <div className="space-y-3 max-h-[600px] overflow-y-auto">
              {getCurrentSchedule().map((block, index) => {
                const isCurrentBlock = getCurrentTimeBlock() === index;
                const categoryColors = {
                  habit: darkMode ? 'bg-blue-900 border-blue-500' : 'bg-blue-50 border-blue-300',
                  college: darkMode ? 'bg-purple-900 border-purple-500' : 'bg-purple-50 border-purple-300',
                  routine: darkMode ? 'bg-gray-700 border-gray-500' : 'bg-gray-100 border-gray-300',
                  special: darkMode ? 'bg-yellow-900 border-yellow-500' : 'bg-yellow-50 border-yellow-300'
                };

                return (
                  <div
                    key={index}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      isCurrentBlock ? 'ring-4 ring-green-500 scale-105' : ''
                    } ${categoryColors[block.category]}`}
                  >
                    {editingSchedule ? (
                      <div className="space-y-3">
                        <input
                          type="text"
                          value={block.time}
                          onChange={(e) => updateScheduleBlock(index, 'time', e.target.value)}
                          className={`w-full p-2 rounded ${darkMode ? 'bg-gray-800 text-white' : 'bg-white'} border border-gray-400`}
                          placeholder="Time (e.g., 6:00 - 7:00)"
                        />
                        <input
                          type="text"
                          value={block.task}
                          onChange={(e) => updateScheduleBlock(index, 'task', e.target.value)}
                          className={`w-full p-2 rounded ${darkMode ? 'bg-gray-800 text-white' : 'bg-white'} border border-gray-400`}
                          placeholder="Task name"
                        />
                      </div>
                    ) : (
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 flex-1">
                          <div className="text-3xl">{block.icon}</div>
                          <div className="flex-1">
                            <p className={`font-semibold ${isCurrentBlock ? 'text-lg' : ''}`}>{block.task}</p>
                            <div className="flex items-center space-x-2 mt-1">
                              <Clock className="w-4 h-4 opacity-70" />
                              <span className="text-sm opacity-70">{block.time}</span>
                            </div>
                          </div>
                        </div>
                        {isCurrentBlock && (
                          <div className="flex items-center space-x-2 text-green-500">
                            <span className="text-sm font-semibold">NOW</span>
                            <ChevronRight className="w-5 h-5 animate-pulse" />
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className={`p-3 rounded-lg ${darkMode ? 'bg-blue-900' : 'bg-blue-50'} text-center`}>
                <p className="text-xs opacity-70">Habit Task</p>
              </div>
              <div className={`p-3 rounded-lg ${darkMode ? 'bg-purple-900' : 'bg-purple-50'} text-center`}>
                <p className="text-xs opacity-70">College</p>
              </div>
              <div className={`p-3 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} text-center`}>
                <p className="text-xs opacity-70">Routine</p>
              </div>
              <div className={`p-3 rounded-lg ${darkMode ? 'bg-yellow-900' : 'bg-yellow-50'} text-center`}>
                <p className="text-xs opacity-70">Special Event</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'habits' && (
          <div className={`p-6 rounded-2xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
            <h2 className="text-2xl font-bold mb-4">Achievements</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[...dailyHabits, ...weekendHabits].map(habit => {
                const streak = getStreak(habit.id);
                const badge = getStreakBadge(streak);
                return (
                  <div key={habit.id} className={`p-4 rounded-xl text-center ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                    <div className="text-4xl mb-2">{badge ? badge.icon : '🎯'}</div>
                    <p className="font-semibold text-sm">{habit.name}</p>
                    <p className={`text-xs mt-1 ${badge ? badge.color : 'text-gray-500'}`}>
                      {badge ? badge.name : 'Keep going!'}
                    </p>
                    <div className="mt-2 flex items-center justify-center space-x-1">
                      <Flame className="w-4 h-4 text-orange-500" />
                      <span className="text-sm font-bold">{streak}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HabitTracker;