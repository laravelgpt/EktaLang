'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  BookOpen, 
  BarChart3, 
  TrendingUp,
  Award,
  Clock,
  Star,
  CheckCircle,
  AlertCircle,
  Plus,
  Edit,
  Eye
} from 'lucide-react';
import { useAuth } from '@/components/AuthProvider';
import { Button } from '@/components/ui/Button';
import { useRouter } from 'next/navigation';

interface Student {
  id: string;
  name: string;
  email: string;
  level: string;
  progress: number;
  lastActive: Date;
  completedLessons: number;
  averageScore: number;
}

interface Lesson {
  id: string;
  title: string;
  category: string;
  difficulty: string;
  studentsCompleted: number;
  averageScore: number;
  status: 'published' | 'draft' | 'archived';
}

export default function TeacherDashboard() {
  const { user } = useAuth();
  const router = useRouter();
  const [students, setStudents] = useState<Student[]>([]);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [stats, setStats] = useState({
    totalStudents: 0,
    activeStudents: 0,
    totalLessons: 0,
    averageProgress: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is teacher
    if (user && user.role !== 'teacher') {
      router.push('/');
      return;
    }

    fetchDashboardData();
  }, [user, router]);

  const fetchDashboardData = async () => {
    try {
      // Mock data for demo
      setStudents([
        {
          id: '1',
          name: 'Md Shamim Hossain',
          email: 'shamim@example.com',
          level: 'intermediate',
          progress: 75,
          lastActive: new Date(Date.now() - 2 * 60 * 60 * 1000),
          completedLessons: 8,
          averageScore: 85
        },
        {
          id: '2',
          name: 'Sarah Ahmed',
          email: 'sarah@example.com',
          level: 'beginner',
          progress: 45,
          lastActive: new Date(Date.now() - 1 * 60 * 60 * 1000),
          completedLessons: 4,
          averageScore: 78
        },
        {
          id: '3',
          name: 'Rahim Khan',
          email: 'rahim@example.com',
          level: 'advanced',
          progress: 90,
          lastActive: new Date(Date.now() - 30 * 60 * 1000),
          completedLessons: 12,
          averageScore: 92
        }
      ]);

      setLessons([
        {
          id: '1',
          title: 'Introduction to EktaLang',
          category: 'introduction',
          difficulty: 'beginner',
          studentsCompleted: 45,
          averageScore: 88,
          status: 'published'
        },
        {
          id: '2',
          title: 'Functions and Control Flow',
          category: 'functions',
          difficulty: 'intermediate',
          studentsCompleted: 32,
          averageScore: 76,
          status: 'published'
        },
        {
          id: '3',
          title: 'Advanced OOP Concepts',
          category: 'classes',
          difficulty: 'advanced',
          studentsCompleted: 18,
          averageScore: 82,
          status: 'draft'
        }
      ]);

      setStats({
        totalStudents: 45,
        activeStudents: 32,
        totalLessons: 8,
        averageProgress: 68
      });
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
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

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'draft':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'archived':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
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

  if (!user || user.role !== 'teacher') {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <BookOpen className="w-16 h-16 text-blue-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            Access Denied
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            You don't have permission to access this page.
          </p>
        </div>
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
            <BookOpen className="w-12 h-12 text-blue-500 mr-4" />
            <span className="gradient-text">Teacher Dashboard</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 dark:text-gray-300"
          >
            Welcome back, {user.username}. Manage your students and lessons.
          </motion.p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { title: 'Total Students', value: stats.totalStudents.toLocaleString(), icon: <Users className="w-6 h-6" />, color: 'bg-blue-500' },
            { title: 'Active Students', value: stats.activeStudents.toLocaleString(), icon: <TrendingUp className="w-6 h-6" />, color: 'bg-green-500' },
            { title: 'Total Lessons', value: stats.totalLessons.toLocaleString(), icon: <BookOpen className="w-6 h-6" />, color: 'bg-purple-500' },
            { title: 'Avg Progress', value: `${stats.averageProgress}%`, icon: <BarChart3 className="w-6 h-6" />, color: 'bg-orange-500' }
          ].map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              className="card p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-lg ${stat.color} text-white flex items-center justify-center`}>
                  {stat.icon}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Students */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="card overflow-hidden"
          >
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold flex items-center">
                  <Users className="w-6 h-6 mr-2 text-ektalang-600" />
                  Your Students
                </h3>
                <Button size="sm">
                  <Plus className="w-4 h-4 mr-1" />
                  Add Student
                </Button>
              </div>
            </div>
            
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              {students.map((student, index) => (
                <motion.div
                  key={student.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="p-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <h4 className="font-semibold text-gray-900 dark:text-gray-100">
                          {student.name}
                        </h4>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(student.level)}`}>
                          {student.level}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{student.email}</p>
                      <div className="flex items-center space-x-4 mt-2">
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          {student.completedLessons} lessons
                        </span>
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          Avg: {student.averageScore}%
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-gray-900 dark:text-gray-100">
                        {student.progress}%
                      </div>
                      <div className="w-20 bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-1">
                        <div 
                          className="bg-ektalang-600 h-2 rounded-full"
                          style={{ width: `${student.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Lessons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="card overflow-hidden"
          >
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold flex items-center">
                  <BookOpen className="w-6 h-6 mr-2 text-ektalang-600" />
                  Your Lessons
                </h3>
                <Button size="sm">
                  <Plus className="w-4 h-4 mr-1" />
                  Create Lesson
                </Button>
              </div>
            </div>
            
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              {lessons.map((lesson, index) => (
                <motion.div
                  key={lesson.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="p-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h4 className="font-semibold text-gray-900 dark:text-gray-100">
                          {lesson.title}
                        </h4>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(lesson.difficulty)}`}>
                          {lesson.difficulty}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(lesson.status)}`}>
                          {lesson.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 capitalize">
                        {lesson.category}
                      </p>
                      <div className="flex items-center space-x-4 mt-2">
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          {lesson.studentsCompleted} completed
                        </span>
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          Avg: {lesson.averageScore}%
                        </span>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Edit className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8"
        >
          <div className="card p-6">
            <h3 className="text-xl font-bold mb-4">Quick Actions</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button className="flex items-center justify-center space-x-2">
                <Plus className="w-4 h-4" />
                <span>Create New Lesson</span>
              </Button>
              <Button variant="outline" className="flex items-center justify-center space-x-2">
                <Users className="w-4 h-4" />
                <span>Manage Students</span>
              </Button>
              <Button variant="outline" className="flex items-center justify-center space-x-2">
                <BarChart3 className="w-4 h-4" />
                <span>View Analytics</span>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
