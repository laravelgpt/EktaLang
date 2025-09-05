'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Trophy, 
  Medal, 
  Crown, 
  Star, 
  TrendingUp,
  Users,
  Award,
  Target,
  Clock,
  Zap
} from 'lucide-react';
import { useAuth } from '@/components/AuthProvider';
import { Button } from '@/components/ui/Button';

interface LeaderboardEntry {
  rank: number;
  username: string;
  totalScore: number;
  streak: number;
  level: string;
  completedLessons: number;
  joinDate: string;
  avatar?: string;
}

interface UserStats {
  totalScore: number;
  streak: number;
  completedLessons: number;
  totalLessons: number;
  completionRate: number;
  level: string;
  rank: number;
}

export default function LeaderboardPage() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [userStats, setUserStats] = useState<UserStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [timeFilter, setTimeFilter] = useState<'all' | 'week' | 'month'>('all');
  const { user } = useAuth();

  useEffect(() => {
    fetchLeaderboard();
    if (user) {
      fetchUserStats();
    }
  }, [user, timeFilter]);

  const fetchLeaderboard = async () => {
    try {
      const response = await fetch(`/api/backend/progress/leaderboard?limit=50&time=${timeFilter}`);
      if (response.ok) {
        const data = await response.json();
        setLeaderboard(data.leaderboard);
      } else {
        // Mock data for demo
        setLeaderboard(generateMockLeaderboard());
      }
    } catch (error) {
      console.error('Failed to fetch leaderboard:', error);
      setLeaderboard(generateMockLeaderboard());
    } finally {
      setLoading(false);
    }
  };

  const fetchUserStats = async () => {
    if (!user) return;
    
    try {
      const response = await fetch('/api/backend/progress/stats', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('ektalang_token')}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setUserStats(data.stats);
      }
    } catch (error) {
      console.error('Failed to fetch user stats:', error);
    }
  };

  const generateMockLeaderboard = (): LeaderboardEntry[] => {
    const mockUsers = [
      { username: 'MdShamimHossain', totalScore: 2450, streak: 15, level: 'advanced', completedLessons: 12 },
      { username: 'EktaLangMaster', totalScore: 2380, streak: 12, level: 'advanced', completedLessons: 11 },
      { username: 'CodeNinja', totalScore: 2200, streak: 8, level: 'intermediate', completedLessons: 10 },
      { username: 'BanglaCoder', totalScore: 1950, streak: 6, level: 'intermediate', completedLessons: 9 },
      { username: 'PythonPro', totalScore: 1800, streak: 4, level: 'intermediate', completedLessons: 8 },
      { username: 'JSExpert', totalScore: 1650, streak: 3, level: 'beginner', completedLessons: 7 },
      { username: 'NewLearner', totalScore: 1200, streak: 2, level: 'beginner', completedLessons: 5 },
      { username: 'Student123', totalScore: 950, streak: 1, level: 'beginner', completedLessons: 4 },
    ];

    return mockUsers.map((user, index) => ({
      rank: index + 1,
      username: user.username,
      totalScore: user.totalScore,
      streak: user.streak,
      level: user.level,
      completedLessons: user.completedLessons,
      joinDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString()
    }));
  };

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="w-6 h-6 text-yellow-500" />;
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 3:
        return <Medal className="w-6 h-6 text-amber-600" />;
      default:
        return <span className="w-6 h-6 flex items-center justify-center text-sm font-bold text-gray-500">#{rank}</span>;
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'beginner':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'advanced':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-4 flex items-center"
          >
            <Trophy className="w-12 h-12 text-yellow-500 mr-4" />
            <span className="gradient-text">Leaderboard</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 dark:text-gray-300"
          >
            See how you rank among EktaLang learners worldwide
          </motion.p>
        </div>

        {/* Time Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="flex space-x-2">
            {[
              { key: 'all', label: 'All Time' },
              { key: 'month', label: 'This Month' },
              { key: 'week', label: 'This Week' }
            ].map((filter) => (
              <button
                key={filter.key}
                onClick={() => setTimeFilter(filter.key as any)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  timeFilter === filter.key
                    ? 'bg-ektalang-600 text-white'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Leaderboard */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="card overflow-hidden"
            >
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-2xl font-bold flex items-center">
                  <TrendingUp className="w-6 h-6 mr-2 text-ektalang-600" />
                  Top Learners
                </h2>
              </div>
              
              <div className="divide-y divide-gray-200 dark:divide-gray-700">
                {leaderboard.map((entry, index) => (
                  <motion.div
                    key={entry.username}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index }}
                    className={`p-6 flex items-center space-x-4 ${
                      entry.username === user?.username ? 'bg-ektalang-50 dark:bg-ektalang-900/20' : ''
                    }`}
                  >
                    <div className="flex-shrink-0">
                      {getRankIcon(entry.rank)}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                          {entry.username}
                        </h3>
                        {entry.username === user?.username && (
                          <span className="text-xs bg-ektalang-100 text-ektalang-800 dark:bg-ektalang-900 dark:text-ektalang-200 px-2 py-1 rounded-full">
                            You
                          </span>
                        )}
                      </div>
                      <div className="flex items-center space-x-4 mt-1">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(entry.level)}`}>
                          {entry.level}
                        </span>
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          {entry.completedLessons} lessons
                        </span>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                        {entry.totalScore.toLocaleString()}
                      </div>
                      <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                        <Zap className="w-4 h-4 mr-1" />
                        {entry.streak} day streak
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* User Stats & Achievements */}
          <div className="space-y-6">
            {/* User Stats */}
            {user && userStats && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="card p-6"
              >
                <h3 className="text-xl font-bold mb-4 flex items-center">
                  <Target className="w-5 h-5 mr-2 text-ektalang-600" />
                  Your Progress
                </h3>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-gray-400">Total Score</span>
                    <span className="font-semibold">{userStats.totalScore.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-gray-400">Current Streak</span>
                    <span className="font-semibold flex items-center">
                      <Zap className="w-4 h-4 mr-1 text-yellow-500" />
                      {userStats.streak} days
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-gray-400">Lessons Completed</span>
                    <span className="font-semibold">{userStats.completedLessons}/{userStats.totalLessons}</span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-gray-400">Completion Rate</span>
                    <span className="font-semibold">{userStats.completionRate}%</span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-gray-400">Your Rank</span>
                    <span className="font-semibold">#{userStats.rank}</span>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Achievements */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="card p-6"
            >
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Award className="w-5 h-5 mr-2 text-ektalang-600" />
                Achievements
              </h3>
              
              <div className="space-y-3">
                {[
                  { name: 'First Steps', description: 'Complete your first lesson', icon: <Star className="w-5 h-5" />, earned: true },
                  { name: 'Streak Master', description: 'Maintain a 7-day streak', icon: <Zap className="w-5 h-5" />, earned: userStats?.streak >= 7 },
                  { name: 'Code Warrior', description: 'Complete 10 lessons', icon: <Trophy className="w-5 h-5" />, earned: userStats?.completedLessons >= 10 },
                  { name: 'Perfect Score', description: 'Get 100% on a lesson', icon: <Medal className="w-5 h-5" />, earned: false }
                ].map((achievement, index) => (
                  <div
                    key={index}
                    className={`flex items-center space-x-3 p-3 rounded-lg ${
                      achievement.earned 
                        ? 'bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-200' 
                        : 'bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400'
                    }`}
                  >
                    <div className={`${achievement.earned ? 'text-green-600' : 'text-gray-400'}`}>
                      {achievement.icon}
                    </div>
                    <div>
                      <div className="font-medium">{achievement.name}</div>
                      <div className="text-sm">{achievement.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Call to Action */}
            {!user && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="card p-6 text-center"
              >
                <Trophy className="w-12 h-12 text-ektalang-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Join the Competition!</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Create an account to track your progress and compete with other learners.
                </p>
                <div className="space-y-2">
                  <Button className="w-full">
                    Sign Up Free
                  </Button>
                  <Button variant="outline" className="w-full">
                    Sign In
                  </Button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
