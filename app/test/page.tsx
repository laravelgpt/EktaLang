'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function TestPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            🎉 EktaLang Platform Test
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
            Enhanced Layout System is Working!
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="card p-6 text-center"
            >
              <div className="w-12 h-12 bg-blue-500 rounded-lg mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-2xl">🎨</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Enhanced Layout</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Beautiful sidebar, header, and footer with smooth animations
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="card p-6 text-center"
            >
              <div className="w-12 h-12 bg-green-500 rounded-lg mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-2xl">📱</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Responsive Design</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Perfect experience on mobile, tablet, and desktop
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="card p-6 text-center"
            >
              <div className="w-12 h-12 bg-purple-500 rounded-lg mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-2xl">⚡</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Smooth Animations</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Framer Motion animations for delightful interactions
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-12 p-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl text-white"
          >
            <h2 className="text-2xl font-bold mb-4">🚀 Platform Status</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
              <div>
                <h3 className="font-semibold mb-2">✅ Working Features:</h3>
                <ul className="space-y-1 text-sm">
                  <li>• Enhanced Layout System</li>
                  <li>• Responsive Sidebar</li>
                  <li>• Sticky Header</li>
                  <li>• Enhanced Footer</li>
                  <li>• Dark/Light Theme</li>
                  <li>• Smooth Animations</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-2">🎯 Ready for:</h3>
                <ul className="space-y-1 text-sm">
                  <li>• Student Learning</li>
                  <li>• Teacher Dashboard</li>
                  <li>• Admin Management</li>
                  <li>• Code Playground</li>
                  <li>• Real Transpiler</li>
                  <li>• Multi-Role Auth</li>
                </ul>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-8 text-center"
          >
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Developed with ❤️ by <span className="font-semibold text-blue-600">Md Shamim Hossain</span>
            </p>
            <div className="flex justify-center space-x-4">
              <a href="/" className="btn-primary">
                Go to Home
              </a>
              <a href="/playground" className="btn-secondary">
                Try Playground
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
