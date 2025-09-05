'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Play, ChevronDown, ChevronUp } from 'lucide-react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { useTheme } from 'next-themes';
import toast from 'react-hot-toast';

interface CodeExampleProps {
  title: string;
  ektalang: string;
  python: string;
  javascript: string;
  c: string;
}

export function CodeExample({ title, ektalang, python, javascript, c }: CodeExampleProps) {
  const [activeTab, setActiveTab] = useState<'ektalang' | 'python' | 'javascript' | 'c'>('ektalang');
  const [isExpanded, setIsExpanded] = useState(false);
  const { theme } = useTheme();

  const languages = [
    { key: 'ektalang' as const, label: 'EktaLang', code: ektalang, color: 'bg-ektalang-500' },
    { key: 'python' as const, label: 'Python', code: python, color: 'bg-yellow-500' },
    { key: 'javascript' as const, label: 'JavaScript', code: javascript, color: 'bg-yellow-400' },
    { key: 'c' as const, label: 'C', code: c, color: 'bg-blue-600' }
  ];

  const copyToClipboard = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      toast.success('Code copied to clipboard!');
    } catch (error) {
      toast.error('Failed to copy code');
    }
  };

  const getLanguageSyntax = (lang: string) => {
    switch (lang) {
      case 'ektalang':
        return 'javascript'; // Use JS syntax for now
      case 'python':
        return 'python';
      case 'javascript':
        return 'javascript';
      case 'c':
        return 'c';
      default:
        return 'javascript';
    }
  };

  return (
    <div className="card overflow-hidden">
      <div className="p-6">
        <h3 className="text-2xl font-bold mb-4 text-center">{title}</h3>
        
        {/* Language Tabs */}
        <div className="flex flex-wrap gap-2 mb-4 justify-center">
          {languages.map((lang) => (
            <button
              key={lang.key}
              onClick={() => setActiveTab(lang.key)}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                activeTab === lang.key
                  ? `${lang.color} text-white shadow-lg`
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>

        {/* Code Display */}
        <div className="relative">
          <div className="bg-gray-900 rounded-lg overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2 bg-gray-800 border-b border-gray-700">
              <div className="flex items-center space-x-2">
                <div className={`w-3 h-3 rounded-full ${languages.find(l => l.key === activeTab)?.color}`}></div>
                <span className="text-sm text-gray-300">
                  {languages.find(l => l.key === activeTab)?.label}
                </span>
              </div>
              <button
                onClick={() => copyToClipboard(languages.find(l => l.key === activeTab)?.code || '')}
                className="p-1 text-gray-400 hover:text-white transition-colors"
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>
            
            <div className="p-4">
              <SyntaxHighlighter
                language={getLanguageSyntax(activeTab)}
                style={theme === 'dark' ? vscDarkPlus : tomorrow}
                customStyle={{
                  background: 'transparent',
                  fontSize: '14px',
                  lineHeight: '1.5',
                }}
                showLineNumbers
              >
                {languages.find(l => l.key === activeTab)?.code || ''}
              </SyntaxHighlighter>
            </div>
          </div>
        </div>

        {/* Expand/Collapse Button */}
        <div className="mt-4 text-center">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center space-x-2 mx-auto px-4 py-2 text-ektalang-600 hover:text-ektalang-700 dark:text-ektalang-400 dark:hover:text-ektalang-300 transition-colors"
          >
            <span className="text-sm font-medium">
              {isExpanded ? 'Show Less' : 'Show All Languages'}
            </span>
            {isExpanded ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Expanded View */}
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-6 space-y-4"
          >
            {languages.map((lang) => (
              <div key={lang.key} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-gray-900 dark:text-gray-100">
                    {lang.label} Output
                  </h4>
                  <button
                    onClick={() => copyToClipboard(lang.code)}
                    className="p-1 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
                <SyntaxHighlighter
                  language={getLanguageSyntax(lang.key)}
                  style={theme === 'dark' ? vscDarkPlus : tomorrow}
                  customStyle={{
                    background: 'transparent',
                    fontSize: '13px',
                    lineHeight: '1.4',
                  }}
                >
                  {lang.code}
                </SyntaxHighlighter>
              </div>
            ))}
          </motion.div>
        )}

        {/* Try It Button */}
        <div className="mt-6 text-center">
          <button className="btn-primary inline-flex items-center space-x-2">
            <Play className="w-4 h-4" />
            <span>Try It Yourself</span>
          </button>
        </div>
      </div>
    </div>
  );
}
