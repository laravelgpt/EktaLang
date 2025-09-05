'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  BookOpen, 
  Code, 
  Trophy, 
  TrendingUp,
  Settings,
  Shield,
  BarChart3,
  Activity,
  AlertCircle,
  CheckCircle,
  Clock,
  Star
} from 'lucide-react';
import { useAuth } from '@/components/AuthProvider';
import { Button } from '@/components/ui/Button';
import { useRouter } from 'next/navigation';

interface DashboardStats {
  totalUsers: number;
  totalLessons: number;
  totalCodeExecutions: number;
  activeUsers: number;
  newUsersToday: number;
  completedLessons: number;
  averageScore: number;
  systemHealth: 'good' | 'warning' | 'error';
}

interface RecentActivity {
  id: string;
  type: 'user_registration' | 'lesson_completion' | 'code_execution' | 'system_alert';
  message: string;
  timestamp: Date;
  severity?: 'info' | 'warning' | 'error';
}

export default function AdminDashboard() {
  const { user } = useAuth();
  const router = useRouter();
  const [stats, setStats] = useState<DashboardStats>({
    totalUsers: 0,
    totalLessons: 0,
    totalCodeExecutions: 0,
    activeUsers: 0,
    newUsersToday: 0,
    completedLessons: 0,
    averageScore: 0,
    systemHealth: 'good'
  });
  const [recentActivity, setRecentActivity] = useState<RecentActivity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is admin
    if (user && user.role !== 'admin') {
      router.push('/');
      return;
    }

    fetchDashboardData();
  }, [user, router]);

  const fetchDashboardData = async () => {
    try {
      // Mock data for demo - in real app, fetch from API
      setStats({
        totalUsers: 1247,
        totalLessons: 15,
        totalCodeExecutions: 8943,
        activeUsers: 89,
        newUsersToday: 12,
        completedLessons: 3456,
        averageScore: 78.5,
        systemHealth: 'good'
      });

      setRecentActivity([
        {
          id: '1',
          type: 'user_registration',
          message: 'New user "MdShamimHossain" registered as student',
          timestamp: new Date(Date.now() - 5 * 60 * 1000),
          severity: 'info'
        },
        {
          id: '2',
          type: 'lesson_completion',
          message: 'User "CodeNinja" completed lesson "Functions" with 95% score',
          timestamp: new Date(Date.now() - 15 * 60 * 1000),
          severity: 'info'
        },
        {
          id: '3',
          type: 'code_execution',
          message: 'High code execution volume detected (150+ requests in last hour)',
          timestamp: new Date(Date.now() - 30 * 60 * 1000),
          severity: 'warning'
        },
        {
          id: '4',
          type: 'system_alert',
          message: 'Transpiler service running normally',
          timestamp: new Date(Date.now() - 45 * 60 * 1000),
          severity: 'info'
        }
      ]);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getHealthColor = (health: string) => {
    switch (health) {
      case 'good':
        return 'text-green-500';
      case 'warning':
        return 'text-yellow-500';
      case 'error':
        return 'text-red-500';
      default:
        return 'text-gray-500';
    }
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'user_registration':
        return <Users className="w-4 h-4" />;
      case 'lesson_completion':
        return <BookOpen className="w-4 h-4" />;
      case 'code_execution':
        return <Code className="w-4 h-4" />;
      case 'system_alert':
        return <AlertCircle className="w-4 h-4" />;
      default:
        return <Activity className="w-4 h-4" />;
    }
  };

  const getSeverityColor = (severity?: string) => {
    switch (severity) {
      case 'error':
        return 'text-red-500';
      case 'warning':
        return 'text-yellow-500';
      case 'info':
        return 'text-blue-500';
      default:
        return 'text-gray-500';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <Shield className="w-16 h-16 text-red-500 mx-auto mb-4" />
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
            <Shield className="w-12 h-12 text-red-500 mr-4" />
            <span className="gradient-text">Admin Dashboard</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 dark:text-gray-300"
          >
            Welcome back, {user.username}. Monitor and manage the EktaLang platform.
          </motion.p>
        </div>

        {/* System Health */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card p-6 mb-8"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className={`w-3 h-3 rounded-full ${getHealthColor(stats.systemHealth)}`}></div>
              <h3 className="text-lg font-semibold">System Health</h3>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-500 dark:text-gray-400">Last updated:</span>
              <span className="text-sm font-medium">{new Date().toLocaleTimeString()}</span>
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { title: 'Total Users', value: stats.totalUsers.toLocaleString(), icon: <Users className="w-6 h-6" />, color: 'bg-blue-500' },
            { title: 'Active Users', value: stats.activeUsers.toLocaleString(), icon: <Activity className="w-6 h-6" />, color: 'bg-green-500' },
            { title: 'Total Lessons', value: stats.totalLessons.toLocaleString(), icon: <BookOpen className="w-6 h-6" />, color: 'bg-purple-500' },
            { title: 'Code Executions', value: stats.totalCodeExecutions.toLocaleString(), icon: <Code className="w-6 h-6" />, color: 'bg-orange-500' }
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Activity */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="card overflow-hidden"
            >
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-xl font-bold flex items-center">
                  <Activity className="w-6 h-6 mr-2 text-ektalang-600" />
                  Recent Activity
                </h3>
              </div>
              
              <div className="divide-y divide-gray-200 dark:divide-gray-700">
                {recentActivity.map((activity, index) => (
                  <motion.div
                    key={activity.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index }}
                    className="p-4 flex items-start space-x-3"
                  >
                    <div className={`flex-shrink-0 ${getSeverityColor(activity.severity)}`}>
                      {getActivityIcon(activity.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-900 dark:text-gray-100">
                        {activity.message}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        {activity.timestamp.toLocaleString()}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Quick Actions */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="card p-6"
            >
              <h3 className="text-lg font-bold mb-4 flex items-center">
                <Settings className="w-5 h-5 mr-2 text-ektalang-600" />
                Quick Actions
              </h3>
              
              <div className="space-y-3">
                <Button className="w-full justify-start">
                  <Users className="w-4 h-4 mr-2" />
                  Manage Users
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <BookOpen className="w-4 h-4 mr-2" />
                  Manage Lessons
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  View Analytics
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Settings className="w-4 h-4 mr-2" />
                  System Settings
                </Button>
              </div>
            </motion.div>

            {/* Platform Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="card p-6"
            >
              <h3 className="text-lg font-bold mb-4 flex items-center">
                <TrendingUp className="w-5 h-5 mr-2 text-ektalang-600" />
                Platform Stats
              </h3>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">New Users Today</span>
                  <span className="font-semibold">{stats.newUsersToday}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Completed Lessons</span>
                  <span className="font-semibold">{stats.completedLessons.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Average Score</span>
                  <span className="font-semibold">{stats.averageScore}%</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
