'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  BookOpen, 
  Code, 
  Zap, 
  Globe,
  ChevronRight,
  ExternalLink,
  Copy,
  Play
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import toast from 'react-hot-toast';

interface DocSection {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  subsections: Array<{
    id: string;
    title: string;
    description: string;
    examples?: string[];
  }>;
}

const docSections: DocSection[] = [
  {
    id: 'introduction',
    title: 'Introduction',
    description: 'Get started with EktaLang',
    icon: <BookOpen className="w-6 h-6" />,
    color: 'bg-blue-500',
    subsections: [
      {
        id: 'what-is-ektalang',
        title: 'What is EktaLang?',
        description: 'Learn about EktaLang\'s unique features and philosophy'
      },
      {
        id: 'installation',
        title: 'Installation',
        description: 'Set up EktaLang on your system'
      },
      {
        id: 'first-program',
        title: 'Your First Program',
        description: 'Write and run your first EktaLang program'
      }
    ]
  },
  {
    id: 'syntax',
    title: 'Basic Syntax',
    description: 'Learn the fundamentals',
    icon: <Code className="w-6 h-6" />,
    color: 'bg-green-500',
    subsections: [
      {
        id: 'print-statements',
        title: 'Print Statements',
        description: 'Output text with chhap and print',
        examples: ['chhap "Hello World"', 'print "Hello World"']
      },
      {
        id: 'comments',
        title: 'Comments',
        description: 'Add comments to your code',
        examples: ['// Single line comment', '/* Multi-line comment */']
      },
      {
        id: 'variables',
        title: 'Variables',
        description: 'Store and manipulate data',
        examples: ['name = "EktaLang"', 'age = 25', 'isActive = true']
      }
    ]
  },
  {
    id: 'control-flow',
    title: 'Control Flow',
    description: 'Conditionals and loops',
    icon: <Zap className="w-6 h-6" />,
    color: 'bg-purple-500',
    subsections: [
      {
        id: 'conditionals',
        title: 'Conditional Statements',
        description: 'Make decisions with jodi/if and naile/else',
        examples: [
          'jodi (age >= 18) { chhap "Adult" }',
          'if (age >= 18) { print "Adult" }'
        ]
      },
      {
        id: 'loops',
        title: 'Loops',
        description: 'Repeat code with jotokkhon/while and jonno/for',
        examples: [
          'jotokkhon (i < 10) { chhap i }',
          'jonno item in list { chhap item }'
        ]
      }
    ]
  },
  {
    id: 'functions',
    title: 'Functions',
    description: 'Reusable code blocks',
    icon: <Code className="w-6 h-6" />,
    color: 'bg-orange-500',
    subsections: [
      {
        id: 'function-definition',
        title: 'Defining Functions',
        description: 'Create functions with kaj/function',
        examples: [
          'kaj greet(name) { chhap "Hello " + name }',
          'function greet(name) { print "Hello " + name }'
        ]
      },
      {
        id: 'return-values',
        title: 'Return Values',
        description: 'Return data with ferot/return',
        examples: [
          'kaj add(a, b) { ferot a + b }',
          'function add(a, b) { return a + b }'
        ]
      }
    ]
  },
  {
    id: 'annotations',
    title: 'Annotations',
    description: 'Special directives',
    icon: <Globe className="w-6 h-6" />,
    color: 'bg-red-500',
    subsections: [
      {
        id: 'script-annotation',
        title: '@script',
        description: 'Mark code for script execution',
        examples: ['@script', 'chhap "This runs as a script"']
      },
      {
        id: 'low-annotation',
        title: '@low',
        description: 'Low-level system access',
        examples: ['@low', '// Direct system calls']
      },
      {
        id: 'export-annotation',
        title: '@export',
        description: 'Export functions and variables',
        examples: ['@export', 'kaj publicFunction() { ... }']
      }
    ]
  }
];

export default function DocsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSection, setSelectedSection] = useState<string | null>(null);

  const filteredSections = docSections.filter(section =>
    section.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    section.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    section.subsections.some(sub => 
      sub.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.description.toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success('Code copied to clipboard!');
    } catch (error) {
      toast.error('Failed to copy code');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            EktaLang <span className="gradient-text">Documentation</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl"
          >
            Complete reference guide for EktaLang programming language. Learn syntax, features, and best practices.
          </motion.p>
        </div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="relative max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search documentation..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input pl-10"
            />
          </div>
        </motion.div>

        {/* Quick Start */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card p-6 mb-8"
        >
          <h2 className="text-2xl font-bold mb-4">Quick Start</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Get up and running with EktaLang in minutes:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/learn">
              <div className="p-4 bg-ektalang-50 dark:bg-ektalang-900/20 rounded-lg hover:bg-ektalang-100 dark:hover:bg-ektalang-900/30 transition-colors">
                <BookOpen className="w-6 h-6 text-ektalang-600 mb-2" />
                <h3 className="font-semibold">Interactive Tutorial</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Learn step by step</p>
              </div>
            </Link>
            <Link href="/playground">
              <div className="p-4 bg-ektalang-50 dark:bg-ektalang-900/20 rounded-lg hover:bg-ektalang-100 dark:hover:bg-ektalang-900/30 transition-colors">
                <Play className="w-6 h-6 text-ektalang-600 mb-2" />
                <h3 className="font-semibold">Try It Live</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Experiment with code</p>
              </div>
            </Link>
            <Link href="/docs/syntax">
              <div className="p-4 bg-ektalang-50 dark:bg-ektalang-900/20 rounded-lg hover:bg-ektalang-100 dark:hover:bg-ektalang-900/30 transition-colors">
                <Code className="w-6 h-6 text-ektalang-600 mb-2" />
                <h3 className="font-semibold">Syntax Reference</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Complete syntax guide</p>
              </div>
            </Link>
          </div>
        </motion.div>

        {/* Documentation Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSections.map((section, index) => (
            <motion.div
              key={section.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              className="card-hover p-6"
            >
              <div className="flex items-center mb-4">
                <div className={`w-12 h-12 rounded-lg ${section.color} text-white flex items-center justify-center mr-4`}>
                  {section.icon}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                    {section.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    {section.description}
                  </p>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                {section.subsections.map((subsection) => (
                  <div key={subsection.id} className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                    <div className="flex-1">
                      <h4 className="font-medium text-sm text-gray-900 dark:text-gray-100">
                        {subsection.title}
                      </h4>
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        {subsection.description}
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between">
                <Link href={`/docs/${section.id}`}>
                  <Button variant="outline" size="sm">
                    View Details
                    <ExternalLink className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
                
                {section.subsections.some(sub => sub.examples) && (
                  <Button
                    onClick={() => {
                      const examples = section.subsections.find(sub => sub.examples)?.examples || [];
                      if (examples.length > 0) {
                        copyToClipboard(examples[0]);
                      }
                    }}
                    variant="ghost"
                    size="sm"
                  >
                    <Copy className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* No Results */}
        {filteredSections.length === 0 && searchQuery && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-12"
          >
            <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
              No results found
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Try searching with different keywords or browse the sections above.
            </p>
          </motion.div>
        )}

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <div className="card p-8">
            <h2 className="text-2xl font-bold mb-4">Need Help?</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Can't find what you're looking for? We're here to help!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/community">
                <Button variant="outline">
                  Join Community
                </Button>
              </Link>
              <Link href="/support">
                <Button>
                  Get Support
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
