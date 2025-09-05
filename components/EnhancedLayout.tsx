'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/components/AuthProvider';
import { useTheme } from 'next-themes';
import { 
  Menu, 
  X, 
  Home, 
  BookOpen, 
  Code, 
  Trophy, 
  User, 
  Settings,
  LogOut,
  Sun,
  Moon,
  ChevronLeft,
  ChevronRight,
  Github,
  Twitter,
  Mail,
  Heart,
  Star,
  Zap,
  Target,
  Award
} from 'lucide-react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { Button } from '@/components/ui/Button';

interface EnhancedLayoutProps {
  children: React.ReactNode;
}

export function EnhancedLayout({ children }: EnhancedLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) {
        setIsSidebarOpen(false);
      }
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const navigationItems = [
    {
      name: 'Home',
      href: '/',
      icon: <Home className="w-5 h-5" />,
      roles: ['student', 'teacher', 'admin']
    },
    {
      name: 'Learn',
      href: '/learn',
      icon: <BookOpen className="w-5 h-5" />,
      roles: ['student', 'teacher', 'admin']
    },
    {
      name: 'Playground',
      href: '/playground',
      icon: <Code className="w-5 h-5" />,
      roles: ['student', 'teacher', 'admin']
    },
    {
      name: 'Docs',
      href: '/docs',
      icon: <BookOpen className="w-5 h-5" />,
      roles: ['student', 'teacher', 'admin']
    },
    {
      name: 'Leaderboard',
      href: '/leaderboard',
      icon: <Trophy className="w-5 h-5" />,
      roles: ['student', 'teacher', 'admin']
    }
  ];

  const roleBasedItems = user?.role === 'teacher' ? [
    {
      name: 'Teacher Dashboard',
      href: '/teacher/dashboard',
      icon: <User className="w-5 h-5" />,
      roles: ['teacher']
    }
  ] : user?.role === 'admin' ? [
    {
      name: 'Admin Dashboard',
      href: '/admin/dashboard',
      icon: <Settings className="w-5 h-5" />,
      roles: ['admin']
    }
  ] : [];

  const allNavigationItems = [...navigationItems, ...roleBasedItems];

  const sidebarVariants = {
    open: {
      x: 0,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 30
      }
    },
    closed: {
      x: '-100%',
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 30
      }
    }
  };

  const overlayVariants = {
    open: {
      opacity: 1,
      transition: { duration: 0.2 }
    },
    closed: {
      opacity: 0,
      transition: { duration: 0.2 }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      {/* Header */}
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white dark:bg-gray-800 shadow-lg border-b border-gray-200 dark:border-gray-700 sticky top-0 z-40"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo and Menu Button */}
            <div className="flex items-center space-x-4">
              <button
                onClick={toggleSidebar}
                className="p-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <Menu className="w-6 h-6" />
              </button>
              
              <Link href="/" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  EktaLang
                </span>
              </Link>
            </div>

            {/* Theme Toggle and User Menu */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="p-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              {user ? (
                <div className="flex items-center space-x-3">
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                      {user.username}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                      {user.role}
                    </p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="p-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <Link href="/auth/login">
                  <Button size="sm">Sign In</Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </motion.header>

      <div className="flex flex-1">
        {/* Mobile Overlay */}
        <AnimatePresence>
          {isSidebarOpen && isMobile && (
            <motion.div
              variants={overlayVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
              onClick={toggleSidebar}
            />
          )}
        </AnimatePresence>

        {/* Sidebar */}
        <AnimatePresence>
          <motion.aside
            variants={sidebarVariants}
            initial="closed"
            animate={isSidebarOpen ? "open" : "closed"}
            className={`
              fixed md:relative inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-800 shadow-xl border-r border-gray-200 dark:border-gray-700
              ${isMobile ? 'transform' : 'transform md:translate-x-0'}
            `}
          >
            <div className="flex flex-col h-full">
              {/* Sidebar Header */}
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                      <Zap className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      EktaLang
                    </span>
                  </div>
                  <button
                    onClick={toggleSidebar}
                    className="md:hidden p-1 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Navigation */}
              <nav className="flex-1 p-4 space-y-2">
                {allNavigationItems
                  .filter(item => !user || item.roles.includes(user.role))
                  .map((item, index) => {
                    const isActive = pathname === item.href;
                    return (
                      <motion.div
                        key={item.name}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Link
                          href={item.href}
                          onClick={() => isMobile && setIsSidebarOpen(false)}
                          className={`
                            flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 group
                            ${isActive 
                              ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg' 
                              : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                            }
                          `}
                        >
                          <div className={`
                            ${isActive ? 'text-white' : 'text-gray-500 dark:text-gray-400 group-hover:text-blue-500'}
                          `}>
                            {item.icon}
                          </div>
                          <span className="font-medium">{item.name}</span>
                        </Link>
                      </motion.div>
                    );
                  })}
              </nav>

              {/* User Info */}
              {user && (
                <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-sm">
                        {user.username.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                        {user.username}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                        {user.role} • Level {user.level}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.aside>
        </AnimatePresence>

        {/* Main Content */}
        <main className={`
          flex-1 transition-all duration-300 ease-in-out
          ${isSidebarOpen && !isMobile ? 'ml-64' : ''}
        `}>
          <div className="min-h-full">
            {children}
          </div>
        </main>
      </div>

      {/* Enhanced Footer */}
      <motion.footer 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  EktaLang
                </span>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mb-4 max-w-md">
                Master EktaLang programming with interactive lessons, hands-on practice, and real-time code execution. 
                Learn the future of programming in your native language.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors">
                  <Github className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors">
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Learn</h3>
              <ul className="space-y-2">
                <li><Link href="/learn" className="text-gray-600 dark:text-gray-400 hover:text-blue-500 transition-colors">Tutorials</Link></li>
                <li><Link href="/playground" className="text-gray-600 dark:text-gray-400 hover:text-blue-500 transition-colors">Playground</Link></li>
                <li><Link href="/docs" className="text-gray-600 dark:text-gray-400 hover:text-blue-500 transition-colors">Documentation</Link></li>
                <li><Link href="/leaderboard" className="text-gray-600 dark:text-gray-400 hover:text-blue-500 transition-colors">Leaderboard</Link></li>
              </ul>
            </div>

            {/* Community */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Community</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-600 dark:text-gray-400 hover:text-blue-500 transition-colors">Discord</a></li>
                <li><a href="#" className="text-gray-600 dark:text-gray-400 hover:text-blue-500 transition-colors">GitHub</a></li>
                <li><a href="#" className="text-gray-600 dark:text-gray-400 hover:text-blue-500 transition-colors">Blog</a></li>
                <li><a href="#" className="text-gray-600 dark:text-gray-400 hover:text-blue-500 transition-colors">Support</a></li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                © 2024 EktaLang Learning Platform. Developed with <Heart className="w-4 h-4 inline text-red-500" /> by{' '}
                <span className="font-semibold text-blue-600">Md Shamim Hossain</span>
              </p>
              <div className="flex items-center space-x-4 mt-4 md:mt-0">
                <span className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                  <Star className="w-4 h-4 text-yellow-500 mr-1" />
                  Made with passion
                </span>
                <span className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                  <Target className="w-4 h-4 text-green-500 mr-1" />
                  Production Ready
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.footer>
    </div>
  );
}
