'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  Play, 
  CheckCircle, 
  Clock, 
  Star,
  ArrowRight,
  Lock,
  Unlock
} from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/components/AuthProvider';
import { Button } from '@/components/ui/Button';

interface Lesson {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedTime: number;
  isCompleted: boolean;
  isLocked: boolean;
  order: number;
}

const lessons: Lesson[] = [
  {
    id: 'introduction',
    title: 'What is EktaLang?',
    description: 'Learn the basics of EktaLang programming language and its unique features',
    category: 'introduction',
    difficulty: 'beginner',
    estimatedTime: 10,
    isCompleted: false,
    isLocked: false,
    order: 1
  },
  {
    id: 'basic-syntax',
    title: 'Basic Syntax',
    description: 'Master the fundamental syntax of EktaLang including print statements and comments',
    category: 'syntax',
    difficulty: 'beginner',
    estimatedTime: 15,
    isCompleted: false,
    isLocked: false,
    order: 2
  },
  {
    id: 'variables-types',
    title: 'Variables & Types',
    description: 'Learn about dynamic and static typing in EktaLang',
    category: 'variables',
    difficulty: 'beginner',
    estimatedTime: 20,
    isCompleted: false,
    isLocked: false,
    order: 3
  },
  {
    id: 'control-flow',
    title: 'Control Flow',
    description: 'Master conditional statements and loops in EktaLang',
    category: 'control-flow',
    difficulty: 'beginner',
    estimatedTime: 25,
    isCompleted: false,
    isLocked: false,
    order: 4
  },
  {
    id: 'functions',
    title: 'Functions',
    description: 'Learn to create and use functions in EktaLang',
    category: 'functions',
    difficulty: 'intermediate',
    estimatedTime: 30,
    isCompleted: false,
    isLocked: false,
    order: 5
  },
  {
    id: 'classes-oop',
    title: 'Classes & OOP',
    description: 'Object-oriented programming concepts in EktaLang',
    category: 'classes',
    difficulty: 'intermediate',
    estimatedTime: 35,
    isCompleted: false,
    isLocked: false,
    order: 6
  },
  {
    id: 'annotations',
    title: 'Annotations',
    description: 'Learn about @script, @low, @export, and other annotations',
    category: 'annotations',
    difficulty: 'intermediate',
    estimatedTime: 25,
    isCompleted: false,
    isLocked: false,
    order: 7
  },
  {
    id: 'modules',
    title: 'Modules & Libraries',
    description: 'Working with modules and external libraries',
    category: 'modules',
    difficulty: 'intermediate',
    estimatedTime: 20,
    isCompleted: false,
    isLocked: false,
    order: 8
  },
  {
    id: 'async-programming',
    title: 'Async Programming',
    description: 'Asynchronous programming and promises in EktaLang',
    category: 'advanced',
    difficulty: 'advanced',
    estimatedTime: 40,
    isCompleted: false,
    isLocked: false,
    order: 9
  },
  {
    id: 'native-build',
    title: 'Native Build',
    description: 'Building native applications with EktaLang',
    category: 'advanced',
    difficulty: 'advanced',
    estimatedTime: 45,
    isCompleted: false,
    isLocked: false,
    order: 10
  }
];

const categories = [
  { key: 'all', label: 'All Lessons', icon: <BookOpen className="w-4 h-4" /> },
  { key: 'introduction', label: 'Introduction', icon: <Play className="w-4 h-4" /> },
  { key: 'syntax', label: 'Syntax', icon: <BookOpen className="w-4 h-4" /> },
  { key: 'variables', label: 'Variables', icon: <BookOpen className="w-4 h-4" /> },
  { key: 'control-flow', label: 'Control Flow', icon: <BookOpen className="w-4 h-4" /> },
  { key: 'functions', label: 'Functions', icon: <BookOpen className="w-4 h-4" /> },
  { key: 'classes', label: 'Classes', icon: <BookOpen className="w-4 h-4" /> },
  { key: 'annotations', label: 'Annotations', icon: <BookOpen className="w-4 h-4" /> },
  { key: 'modules', label: 'Modules', icon: <BookOpen className="w-4 h-4" /> },
  { key: 'advanced', label: 'Advanced', icon: <Star className="w-4 h-4" /> }
];

export default function LearnPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { user } = useAuth();

  const filteredLessons = selectedCategory === 'all' 
    ? lessons 
    : lessons.filter(lesson => lesson.category === selectedCategory);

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

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Learn <span className="gradient-text">EktaLang</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
          >
            Master EktaLang programming with our comprehensive, interactive learning path
          </motion.p>
        </div>

        {/* Progress Overview */}
        {user && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="card p-6 mb-8"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                Your Progress
              </h2>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                {lessons.filter(l => l.isCompleted).length} of {lessons.length} lessons completed
              </div>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
              <div 
                className="bg-ektalang-600 h-3 rounded-full transition-all duration-500"
                style={{ 
                  width: `${(lessons.filter(l => l.isCompleted).length / lessons.length) * 100}%` 
                }}
              ></div>
            </div>
          </motion.div>
        )}

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-8"
        >
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category.key}
                onClick={() => setSelectedCategory(category.key)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedCategory === category.key
                    ? 'bg-ektalang-600 text-white'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                {category.icon}
                <span>{category.label}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Lessons Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredLessons.map((lesson, index) => (
            <motion.div
              key={lesson.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              className={`card-hover p-6 relative ${
                lesson.isLocked ? 'opacity-60' : ''
              }`}
            >
              {/* Lock Icon */}
              {lesson.isLocked && (
                <div className="absolute top-4 right-4">
                  <Lock className="w-5 h-5 text-gray-400" />
                </div>
              )}

              {/* Completion Status */}
              {lesson.isCompleted && (
                <div className="absolute top-4 right-4">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                </div>
              )}

              {/* Lesson Number */}
              <div className="flex items-center justify-between mb-4">
                <div className="w-8 h-8 bg-ektalang-100 dark:bg-ektalang-900 rounded-full flex items-center justify-center">
                  <span className="text-ektalang-600 dark:text-ektalang-400 font-semibold text-sm">
                    {lesson.order}
                  </span>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(lesson.difficulty)}`}>
                  {lesson.difficulty}
                </span>
              </div>

              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-gray-100">
                {lesson.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                {lesson.description}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1 text-sm text-gray-500 dark:text-gray-400">
                  <Clock className="w-4 h-4" />
                  <span>{lesson.estimatedTime} min</span>
                </div>
                
                <Link href={`/learn/${lesson.id}`}>
                  <Button
                    disabled={lesson.isLocked}
                    className="flex items-center space-x-1"
                  >
                    <span>{lesson.isCompleted ? 'Review' : 'Start'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        {!user && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-center mt-12"
          >
            <div className="card p-8 max-w-2xl mx-auto">
              <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-gray-100">
                Ready to Start Learning?
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Create a free account to track your progress, save your code, and unlock all features.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/auth/register">
                  <Button size="lg" className="btn-primary">
                    Create Free Account
                  </Button>
                </Link>
                <Link href="/auth/login">
                  <Button size="lg" variant="outline">
                    Sign In
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
