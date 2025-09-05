'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  Play, 
  CheckCircle, 
  Clock, 
  Star,
  BookOpen,
  Code,
  Lightbulb,
  Trophy
} from 'lucide-react';
import Link from 'next/link';
import { CodeEditor } from '@/components/CodeEditor';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/components/AuthProvider';
import toast from 'react-hot-toast';

interface LessonContent {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: string;
  estimatedTime: number;
  content: {
    introduction: string;
    theory: string;
    examples: Array<{
      title: string;
      description: string;
      code: string;
      output: string;
      explanation: string;
    }>;
    exercises: Array<{
      title: string;
      description: string;
      starterCode: string;
      solution: string;
      testCases: Array<{
        input: string;
        expectedOutput: string;
      }>;
      hints: string[];
    }>;
  };
}

// Mock lesson data - in real app, this would come from API
const lessonData: Record<string, LessonContent> = {
  'introduction': {
    id: 'introduction',
    title: 'What is EktaLang?',
    description: 'Learn the basics of EktaLang programming language and its unique features',
    category: 'introduction',
    difficulty: 'beginner',
    estimatedTime: 10,
    content: {
      introduction: 'EktaLang is a modern programming language that bridges the gap between Bangla and English programming. It allows developers to write code using familiar Bangla keywords while maintaining compatibility with multiple backend languages.',
      theory: 'EktaLang was designed with the following principles in mind:\n\n1. **Accessibility**: Use familiar Bangla words for programming concepts\n2. **Multi-backend**: Transpile to Python, JavaScript, and C\n3. **Modern**: Support for modern programming paradigms\n4. **Educational**: Easy to learn for beginners',
      examples: [
        {
          title: 'Hello World in EktaLang',
          description: 'The traditional first program in any language',
          code: 'chhap "Hello, World!"',
          output: 'Hello, World!',
          explanation: 'The `chhap` keyword is used to print output to the console. It\'s the Bangla equivalent of "print".'
        },
        {
          title: 'Using English Alias',
          description: 'You can also use English keywords',
          code: 'print "Hello, World!"',
          output: 'Hello, World!',
          explanation: 'EktaLang supports both Bangla and English keywords for maximum flexibility.'
        }
      ],
      exercises: [
        {
          title: 'Your First Program',
          description: 'Write a program that prints your name',
          starterCode: '// Write your code here\nchhap "Your Name Here"',
          solution: 'chhap "John Doe"',
          testCases: [
            {
              input: 'chhap "John Doe"',
              expectedOutput: 'John Doe'
            }
          ],
          hints: [
            'Use the chhap keyword to print text',
            'Remember to put your name in quotes'
          ]
        }
      ]
    }
  },
  'basic-syntax': {
    id: 'basic-syntax',
    title: 'Basic Syntax',
    description: 'Master the fundamental syntax of EktaLang including print statements and comments',
    category: 'syntax',
    difficulty: 'beginner',
    estimatedTime: 15,
    content: {
      introduction: 'Every programming language has its own syntax rules. In this lesson, you\'ll learn the basic syntax elements of EktaLang.',
      theory: 'EktaLang syntax includes:\n\n1. **Print Statements**: `chhap` or `print`\n2. **Comments**: `//` for single line, `/* */` for multi-line\n3. **Strings**: Enclosed in double quotes\n4. **Case Sensitivity**: EktaLang is case-sensitive\n5. **Semicolons**: Optional but recommended',
      examples: [
        {
          title: 'Print Statements',
          description: 'Different ways to print output',
          code: `chhap "Hello from EktaLang!"
print "This is also valid"
chhap "Numbers: " + 42`,
          output: `Hello from EktaLang!
This is also valid
Numbers: 42`,
          explanation: 'Both `chhap` and `print` work the same way. You can concatenate strings with the `+` operator.'
        },
        {
          title: 'Comments',
          description: 'Adding comments to your code',
          code: `// This is a single line comment
chhap "Hello World" // Inline comment

/*
This is a multi-line comment
You can write multiple lines here
*/`,
          output: 'Hello World',
          explanation: 'Comments help explain your code and are ignored by the compiler.'
        }
      ],
      exercises: [
        {
          title: 'Print Your Information',
          description: 'Create a program that prints your name, age, and favorite programming language',
          starterCode: `// Print your name
// Print your age
// Print your favorite programming language`,
          solution: `chhap "My name is John Doe"
chhap "I am 25 years old"
chhap "My favorite language is EktaLang"`,
          testCases: [
            {
              input: 'chhap "My name is John Doe"',
              expectedOutput: 'My name is John Doe'
            }
          ],
          hints: [
            'Use chhap for each piece of information',
            'Put text in quotes',
            'Each statement should be on a new line'
          ]
        }
      ]
    }
  }
};

export default function LessonPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const [lesson, setLesson] = useState<LessonContent | null>(null);
  const [currentExample, setCurrentExample] = useState(0);
  const [currentExercise, setCurrentExercise] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [userCode, setUserCode] = useState('');

  useEffect(() => {
    const lessonId = params.lessonId as string;
    const lessonContent = lessonData[lessonId];
    
    if (lessonContent) {
      setLesson(lessonContent);
      setUserCode(lessonContent.content.exercises[0]?.starterCode || '');
    } else {
      toast.error('Lesson not found');
      router.push('/learn');
    }
  }, [params.lessonId, router]);

  const handleCodeChange = (code: string) => {
    setUserCode(code);
  };

  const handleRunCode = async (code: string) => {
    // In a real app, this would call the backend transpiler
    try {
      // Simulate code execution
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Simple validation for demo
      if (code.includes('chhap') || code.includes('print')) {
        return {
          success: true,
          output: 'Code executed successfully!',
          error: '',
          transpiled: {
            python: code.replace(/chhap/g, 'print'),
            javascript: code.replace(/chhap/g, 'console.log'),
            c: code.replace(/chhap/g, 'printf')
          }
        };
      } else {
        return {
          success: false,
          output: '',
          error: 'No output generated. Try using chhap or print statements.',
          transpiled: {}
        };
      }
    } catch (error) {
      return {
        success: false,
        output: '',
        error: 'Execution failed',
        transpiled: {}
      };
    }
  };

  const checkExercise = () => {
    if (!lesson) return;
    
    const exercise = lesson.content.exercises[currentExercise];
    const isCorrect = userCode.trim().includes('chhap') || userCode.trim().includes('print');
    
    if (isCorrect) {
      toast.success('Exercise completed!');
      setIsCompleted(true);
      
      // In real app, save progress to backend
      if (user) {
        // Save progress
      }
    } else {
      toast.error('Try again! Make sure to use chhap or print statements.');
    }
  };

  if (!lesson) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/learn">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Lessons
            </Button>
          </Link>
          
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                {lesson.title}
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                {lesson.description}
              </p>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1 text-sm text-gray-500 dark:text-gray-400">
                <Clock className="w-4 h-4" />
                <span>{lesson.estimatedTime} min</span>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                lesson.difficulty === 'beginner' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                lesson.difficulty === 'intermediate' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
              }`}>
                {lesson.difficulty}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Introduction */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="card p-6"
            >
              <h2 className="text-2xl font-bold mb-4 flex items-center">
                <BookOpen className="w-6 h-6 mr-2 text-ektalang-600" />
                Introduction
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                {lesson.content.introduction}
              </p>
            </motion.div>

            {/* Theory */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="card p-6"
            >
              <h2 className="text-2xl font-bold mb-4 flex items-center">
                <Lightbulb className="w-6 h-6 mr-2 text-ektalang-600" />
                Theory
              </h2>
              <div className="prose dark:prose-invert max-w-none">
                <pre className="whitespace-pre-wrap text-gray-700 dark:text-gray-300">
                  {lesson.content.theory}
                </pre>
              </div>
            </motion.div>

            {/* Examples */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="card p-6"
            >
              <h2 className="text-2xl font-bold mb-4 flex items-center">
                <Code className="w-6 h-6 mr-2 text-ektalang-600" />
                Examples
              </h2>
              
              <div className="space-y-6">
                {lesson.content.examples.map((example, index) => (
                  <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                    <h3 className="text-lg font-semibold mb-2">{example.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-3">{example.description}</p>
                    
                    <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-sm mb-3">
                      <pre>{example.code}</pre>
                    </div>
                    
                    <div className="bg-green-900 text-green-100 p-4 rounded-lg font-mono text-sm mb-3">
                      <div className="text-xs text-green-300 mb-1">Output:</div>
                      <pre>{example.output}</pre>
                    </div>
                    
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      <strong>Explanation:</strong> {example.explanation}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Exercises */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="card p-6"
            >
              <h2 className="text-2xl font-bold mb-4 flex items-center">
                <Trophy className="w-6 h-6 mr-2 text-ektalang-600" />
                Exercise
              </h2>
              
              {lesson.content.exercises.map((exercise, index) => (
                <div key={index} className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold mb-2">{exercise.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400">{exercise.description}</p>
                  </div>
                  
                  <CodeEditor
                    initialCode={exercise.starterCode}
                    language="ektalang"
                    onCodeChange={handleCodeChange}
                    onRun={handleRunCode}
                    height="200px"
                  />
                  
                  <div className="flex items-center space-x-4">
                    <Button onClick={checkExercise} disabled={isCompleted}>
                      {isCompleted ? (
                        <>
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Completed
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4 mr-2" />
                          Check Solution
                        </>
                      )}
                    </Button>
                    
                    {exercise.hints.length > 0 && (
                      <details className="text-sm">
                        <summary className="cursor-pointer text-ektalang-600 hover:text-ektalang-700">
                          Show Hints
                        </summary>
                        <ul className="mt-2 space-y-1 text-gray-600 dark:text-gray-400">
                          {exercise.hints.map((hint, hintIndex) => (
                            <li key={hintIndex}>• {hint}</li>
                          ))}
                        </ul>
                      </details>
                    )}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Progress */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="card p-6"
            >
              <h3 className="font-semibold mb-4">Lesson Progress</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-sm">Introduction</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-sm">Theory</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-sm">Examples</span>
                </div>
                <div className="flex items-center space-x-2">
                  {isCompleted ? (
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  ) : (
                    <div className="w-4 h-4 border-2 border-gray-300 rounded-full" />
                  )}
                  <span className="text-sm">Exercise</span>
                </div>
              </div>
            </motion.div>

            {/* Next Lesson */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="card p-6"
            >
              <h3 className="font-semibold mb-4">What's Next?</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                Continue your learning journey with the next lesson.
              </p>
              <Button className="w-full">
                Next Lesson
                <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
