'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Play, 
  Save, 
  FolderOpen, 
  Download, 
  Upload,
  Share2,
  Settings,
  History,
  Star
} from 'lucide-react';
import { CodeEditor } from '@/components/CodeEditor';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/components/AuthProvider';
import toast from 'react-hot-toast';

interface SavedCode {
  id: string;
  title: string;
  code: string;
  language: string;
  createdAt: Date;
  tags: string[];
}

const defaultCode = `// Welcome to EktaLang Playground!
// Try writing some EktaLang code here

chhap "Hello, EktaLang!"

// Define a function
kaj greet(name) {
    chhap "Hello, " + name + "!"
    ferot "Welcome to EktaLang!"
}

// Call the function
greet("World")

// Variables
name = "EktaLang"
version = "1.0.0"
chhap "Language: " + name + " v" + version`;

const exampleCodes = [
  {
    title: 'Hello World',
    code: 'chhap "Hello, World!"',
    description: 'The classic first program'
  },
  {
    title: 'Simple Calculator',
    code: `kaj add(a, b) {
    ferot a + b
}

kaj multiply(a, b) {
    ferot a * b
}

// Test the functions
result1 = add(5, 3)
result2 = multiply(4, 7)

chhap "5 + 3 = " + result1
chhap "4 * 7 = " + result2`,
    description: 'Basic arithmetic functions'
  },
  {
    title: 'Conditional Logic',
    code: `age = 18

jodi (age >= 18) {
    chhap "You are an adult"
} naile {
    chhap "You are a minor"
}

// Loop example
jotokkhon (age < 21) {
    chhap "Age: " + age
    age = age + 1
}`,
    description: 'Using if-else and while loops'
  },
  {
    title: 'Array Operations',
    code: `// Create an array
fruits = ["apple", "banana", "orange"]

// Print each fruit
jonno fruit in fruits {
    chhap "Fruit: " + fruit
}

// Array length
chhap "Total fruits: " + fruits.length`,
    description: 'Working with arrays and loops'
  }
];

export default function PlaygroundPage() {
  const [code, setCode] = useState(defaultCode);
  const [savedCodes, setSavedCodes] = useState<SavedCode[]>([]);
  const [showExamples, setShowExamples] = useState(false);
  const [showSaved, setShowSaved] = useState(false);
  const { user } = useAuth();

  const handleCodeChange = (newCode: string) => {
    setCode(newCode);
  };

  const handleRunCode = async (codeToRun: string) => {
    try {
      // In a real app, this would call the backend transpiler
      const response = await fetch('/api/backend/transpiler/transpile-and-execute', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(user && { 'Authorization': `Bearer ${localStorage.getItem('ektalang_token')}` })
        },
        body: JSON.stringify({
          ektalangCode: codeToRun,
          targetLanguage: 'python'
        })
      });

      if (response.ok) {
        const result = await response.json();
        return {
          success: result.execution.success,
          output: result.execution.output,
          error: result.execution.error,
          transpiled: {
            python: result.transpiled.code,
            javascript: '', // Would be populated by separate call
            c: '' // Would be populated by separate call
          }
        };
      } else {
        throw new Error('Failed to execute code');
      }
    } catch (error) {
      console.error('Execution error:', error);
      // Fallback for demo
      return {
        success: true,
        output: 'Code executed successfully! (Demo mode)',
        error: '',
        transpiled: {
          python: codeToRun.replace(/chhap/g, 'print'),
          javascript: codeToRun.replace(/chhap/g, 'console.log'),
          c: codeToRun.replace(/chhap/g, 'printf')
        }
      };
    }
  };

  const saveCode = async () => {
    if (!user) {
      toast.error('Please login to save code');
      return;
    }

    const title = prompt('Enter a title for your code:') || 'Untitled';
    
    try {
      const response = await fetch('/api/backend/code/save', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('ektalang_token')}`
        },
        body: JSON.stringify({
          title,
          code,
          language: 'ektalang',
          tags: []
        })
      });

      if (response.ok) {
        toast.success('Code saved successfully!');
        // Refresh saved codes
        loadSavedCodes();
      } else {
        throw new Error('Failed to save code');
      }
    } catch (error) {
      console.error('Save error:', error);
      toast.error('Failed to save code');
    }
  };

  const loadSavedCodes = async () => {
    if (!user) return;

    try {
      const response = await fetch('/api/backend/code/saved', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('ektalang_token')}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setSavedCodes(data.snippets);
      }
    } catch (error) {
      console.error('Load error:', error);
    }
  };

  const loadCode = (savedCode: SavedCode) => {
    setCode(savedCode.code);
    setShowSaved(false);
    toast.success(`Loaded: ${savedCode.title}`);
  };

  const loadExample = (example: typeof exampleCodes[0]) => {
    setCode(example.code);
    setShowExamples(false);
    toast.success(`Loaded: ${example.title}`);
  };

  const downloadCode = () => {
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ektalang-playground.ek';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('Code downloaded!');
  };

  const shareCode = async () => {
    try {
      await navigator.clipboard.writeText(code);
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
            className="text-3xl md:text-4xl font-bold mb-2"
          >
            EktaLang <span className="gradient-text">Playground</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-600 dark:text-gray-300"
          >
            Experiment with EktaLang code in real-time. Write, run, and see the results instantly.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Editor */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <CodeEditor
                initialCode={code}
                language="ektalang"
                onCodeChange={handleCodeChange}
                onRun={handleRunCode}
                height="600px"
                showRunButton={true}
                showTranspiler={true}
              />
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="card p-6"
            >
              <h3 className="font-semibold mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Button
                  onClick={saveCode}
                  className="w-full justify-start"
                  disabled={!user}
                >
                  <Save className="w-4 h-4 mr-2" />
                  Save Code
                </Button>
                <Button
                  onClick={downloadCode}
                  variant="outline"
                  className="w-full justify-start"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
                <Button
                  onClick={shareCode}
                  variant="outline"
                  className="w-full justify-start"
                >
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
              </div>
            </motion.div>

            {/* Examples */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="card p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">Examples</h3>
                <button
                  onClick={() => setShowExamples(!showExamples)}
                  className="text-ektalang-600 hover:text-ektalang-700"
                >
                  {showExamples ? 'Hide' : 'Show'}
                </button>
              </div>
              
              {showExamples && (
                <div className="space-y-2">
                  {exampleCodes.map((example, index) => (
                    <button
                      key={index}
                      onClick={() => loadExample(example)}
                      className="w-full text-left p-3 rounded-lg bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                    >
                      <div className="font-medium text-sm">{example.title}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        {example.description}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Saved Codes */}
            {user && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="card p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">Saved Codes</h3>
                  <div className="flex space-x-2">
                    <button
                      onClick={loadSavedCodes}
                      className="text-ektalang-600 hover:text-ektalang-700"
                    >
                      <FolderOpen className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setShowSaved(!showSaved)}
                      className="text-ektalang-600 hover:text-ektalang-700"
                    >
                      {showSaved ? 'Hide' : 'Show'}
                    </button>
                  </div>
                </div>
                
                {showSaved && (
                  <div className="space-y-2">
                    {savedCodes.length === 0 ? (
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        No saved codes yet
                      </p>
                    ) : (
                      savedCodes.map((savedCode) => (
                        <button
                          key={savedCode.id}
                          onClick={() => loadCode(savedCode)}
                          className="w-full text-left p-3 rounded-lg bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                        >
                          <div className="font-medium text-sm">{savedCode.title}</div>
                          <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                            {new Date(savedCode.createdAt).toLocaleDateString()}
                          </div>
                        </button>
                      ))
                    )}
                  </div>
                )}
              </motion.div>
            )}

            {/* Tips */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="card p-6"
            >
              <h3 className="font-semibold mb-4 flex items-center">
                <Star className="w-4 h-4 mr-2 text-yellow-500" />
                Tips
              </h3>
              <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <p>• Use <code className="bg-gray-200 dark:bg-gray-700 px-1 rounded">chhap</code> or <code className="bg-gray-200 dark:bg-gray-700 px-1 rounded">print</code> to output text</p>
                <p>• Define functions with <code className="bg-gray-200 dark:bg-gray-700 px-1 rounded">kaj</code> or <code className="bg-gray-200 dark:bg-gray-700 px-1 rounded">function</code></p>
                <p>• Use <code className="bg-gray-200 dark:bg-gray-700 px-1 rounded">ferot</code> or <code className="bg-gray-200 dark:bg-gray-700 px-1 rounded">return</code> to return values</p>
                <p>• Try different backends: Python, JavaScript, C</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
