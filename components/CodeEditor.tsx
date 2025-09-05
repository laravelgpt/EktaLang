'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Editor } from '@monaco-editor/react';
import { motion } from 'framer-motion';
import { 
  Play, 
  Copy, 
  Download, 
  RotateCcw, 
  Settings,
  CheckCircle,
  XCircle,
  Loader
} from 'lucide-react';
import { useTheme } from 'next-themes';
import toast from 'react-hot-toast';
import { Button } from '@/components/ui/Button';

interface CodeEditorProps {
  initialCode?: string;
  language?: string;
  onCodeChange?: (code: string) => void;
  onRun?: (code: string) => Promise<ExecutionResult>;
  height?: string;
  showRunButton?: boolean;
  showTranspiler?: boolean;
}

interface ExecutionResult {
  success: boolean;
  output: string;
  error: string;
  transpiled?: {
    python?: string;
    javascript?: string;
    c?: string;
  };
}

export function CodeEditor({
  initialCode = '',
  language = 'ektalang',
  onCodeChange,
  onRun,
  height = '400px',
  showRunButton = true,
  showTranspiler = true
}: CodeEditorProps) {
  const [code, setCode] = useState(initialCode);
  const [isRunning, setIsRunning] = useState(false);
  const [executionResult, setExecutionResult] = useState<ExecutionResult | null>(null);
  const [activeBackend, setActiveBackend] = useState<'python' | 'javascript' | 'c'>('python');
  const [showSettings, setShowSettings] = useState(false);
  const { theme } = useTheme();
  const editorRef = useRef<any>(null);

  useEffect(() => {
    if (onCodeChange) {
      onCodeChange(code);
    }
  }, [code, onCodeChange]);

  const handleEditorDidMount = (editor: any) => {
    editorRef.current = editor;
    
    // Configure EktaLang syntax highlighting
    if (language === 'ektalang') {
      monaco.languages.register({ id: 'ektalang' });
      monaco.languages.setMonarchTokensProvider('ektalang', {
        tokenizer: {
          root: [
            [/\b(chhap|print|kaj|function|ferot|return|jodi|if|naile|else|jotokkhon|while|jonno|for)\b/, 'keyword'],
            [/"([^"\\]|\\.)*$/, 'string.invalid'],
            [/"/, 'string', '@string'],
            [/'([^'\\]|\\.)*$/, 'string.invalid'],
            [/'/, 'string', '@string_single'],
            [/\d+/, 'number'],
            [/\/\/.*$/, 'comment'],
            [/\/\*/, 'comment', '@comment'],
            [/[{}()\[\]]/, '@brackets'],
            [/[a-zA-Z_$][a-zA-Z0-9_$]*/, 'identifier']
          ],
          string: [
            [/[^\\"]+/, 'string'],
            [/\\./, 'string.escape'],
            [/"/, 'string', '@pop']
          ],
          string_single: [
            [/[^\\']+/, 'string'],
            [/\\./, 'string.escape'],
            [/'/, 'string', '@pop']
          ],
          comment: [
            [/[^\/*]+/, 'comment'],
            [/\*\//, 'comment', '@pop'],
            [/[\/*]/, 'comment']
          ]
        }
      });
    }
  };

  const runCode = async () => {
    if (!onRun) return;
    
    setIsRunning(true);
    setExecutionResult(null);
    
    try {
      const result = await onRun(code);
      setExecutionResult(result);
      
      if (result.success) {
        toast.success('Code executed successfully!');
      } else {
        toast.error('Code execution failed');
      }
    } catch (error) {
      console.error('Execution error:', error);
      toast.error('Failed to execute code');
      setExecutionResult({
        success: false,
        output: '',
        error: 'Failed to execute code'
      });
    } finally {
      setIsRunning(false);
    }
  };

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(code);
      toast.success('Code copied to clipboard!');
    } catch (error) {
      toast.error('Failed to copy code');
    }
  };

  const downloadCode = () => {
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ektalang-code.${language === 'ektalang' ? 'ek' : language}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('Code downloaded!');
  };

  const resetCode = () => {
    setCode(initialCode);
    setExecutionResult(null);
    toast.success('Code reset!');
  };

  const backends = [
    { key: 'python' as const, label: 'Python', color: 'bg-yellow-500' },
    { key: 'javascript' as const, label: 'JavaScript', color: 'bg-yellow-400' },
    { key: 'c' as const, label: 'C', color: 'bg-blue-600' }
  ];

  return (
    <div className="card overflow-hidden">
      {/* Editor Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-4">
          <h3 className="font-semibold text-gray-900 dark:text-gray-100">
            EktaLang Editor
          </h3>
          {showTranspiler && (
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600 dark:text-gray-400">Backend:</span>
              <div className="flex space-x-1">
                {backends.map((backend) => (
                  <button
                    key={backend.key}
                    onClick={() => setActiveBackend(backend.key)}
                    className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                      activeBackend === backend.key
                        ? `${backend.color} text-white`
                        : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                    }`}
                  >
                    {backend.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
          >
            <Settings className="w-4 h-4" />
          </button>
          <button
            onClick={copyCode}
            className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
          >
            <Copy className="w-4 h-4" />
          </button>
          <button
            onClick={downloadCode}
            className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
          >
            <Download className="w-4 h-4" />
          </button>
          <button
            onClick={resetCode}
            className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          {showRunButton && (
            <Button
              onClick={runCode}
              disabled={isRunning}
              className="flex items-center space-x-2"
            >
              {isRunning ? (
                <Loader className="w-4 h-4 animate-spin" />
              ) : (
                <Play className="w-4 h-4" />
              )}
              <span>{isRunning ? 'Running...' : 'Run'}</span>
            </Button>
          )}
        </div>
      </div>

      {/* Code Editor */}
      <div style={{ height }}>
        <Editor
          height="100%"
          language={language === 'ektalang' ? 'ektalang' : language}
          value={code}
          onChange={(value) => setCode(value || '')}
          onMount={handleEditorDidMount}
          theme={theme === 'dark' ? 'vs-dark' : 'light'}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            lineNumbers: 'on',
            roundedSelection: false,
            scrollBeyondLastLine: false,
            automaticLayout: true,
            tabSize: 2,
            insertSpaces: true,
            wordWrap: 'on',
            folding: true,
            lineDecorationsWidth: 0,
            lineNumbersMinChars: 3,
            renderLineHighlight: 'line',
            cursorStyle: 'line',
            cursorBlinking: 'blink',
            selectOnLineNumbers: true,
            glyphMargin: false,
            contextmenu: true,
            mouseWheelZoom: true,
            smoothScrolling: true,
            cursorSmoothCaretAnimation: true,
            formatOnPaste: true,
            formatOnType: true,
          }}
        />
      </div>

      {/* Execution Results */}
      {executionResult && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-t border-gray-200 dark:border-gray-700"
        >
          <div className="p-4">
            <div className="flex items-center space-x-2 mb-3">
              {executionResult.success ? (
                <CheckCircle className="w-5 h-5 text-green-500" />
              ) : (
                <XCircle className="w-5 h-5 text-red-500" />
              )}
              <h4 className="font-semibold text-gray-900 dark:text-gray-100">
                {executionResult.success ? 'Execution Successful' : 'Execution Failed'}
              </h4>
            </div>

            {executionResult.output && (
              <div className="mb-4">
                <h5 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Output:
                </h5>
                <div className="bg-gray-900 text-green-400 p-3 rounded-lg font-mono text-sm overflow-x-auto">
                  <pre>{executionResult.output}</pre>
                </div>
              </div>
            )}

            {executionResult.error && (
              <div className="mb-4">
                <h5 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Error:
                </h5>
                <div className="bg-gray-900 text-red-400 p-3 rounded-lg font-mono text-sm overflow-x-auto">
                  <pre>{executionResult.error}</pre>
                </div>
              </div>
            )}

            {executionResult.transpiled && showTranspiler && (
              <div>
                <h5 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Transpiled Code ({backends.find(b => b.key === activeBackend)?.label}):
                </h5>
                <div className="bg-gray-900 text-gray-300 p-3 rounded-lg font-mono text-sm overflow-x-auto">
                  <pre>{executionResult.transpiled[activeBackend] || 'No transpiled code available'}</pre>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
}
