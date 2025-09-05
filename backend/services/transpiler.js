const { spawn } = require('child_process');
const fs = require('fs-extra');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

class EktaLangTranspiler {
  constructor() {
    this.tempDir = path.join(__dirname, '../temp');
    this.ensureTempDir();
  }

  async ensureTempDir() {
    await fs.ensureDir(this.tempDir);
  }

  async transpileToPython(code) {
    try {
      // Enhanced EktaLang to Python transpilation
      let pythonCode = this.ektalangToPython(code);
      
      return {
        code: pythonCode,
        language: 'python',
        success: true,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      return {
        code: '',
        language: 'python',
        success: false,
        error: error.message,
        timestamp: new Date().toISOString()
      };
    }
  }

  async transpileToJavaScript(code) {
    try {
      let jsCode = this.ektalangToJavaScript(code);
      
      return {
        code: jsCode,
        language: 'javascript',
        success: true,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      return {
        code: '',
        language: 'javascript',
        success: false,
        error: error.message,
        timestamp: new Date().toISOString()
      };
    }
  }

  async transpileToC(code) {
    try {
      let cCode = this.ektalangToC(code);
      
      return {
        code: cCode,
        language: 'c',
        success: true,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      return {
        code: '',
        language: 'c',
        success: false,
        error: error.message,
        timestamp: new Date().toISOString()
      };
    }
  }

  async executeCode(code, targetLanguage = 'python') {
    const sessionId = uuidv4();
    const sessionDir = path.join(this.tempDir, sessionId);
    
    try {
      await fs.ensureDir(sessionDir);
      
      let result;
      switch (targetLanguage) {
        case 'python':
          result = await this.executePython(code, sessionDir);
          break;
        case 'javascript':
          result = await this.executeJavaScript(code, sessionDir);
          break;
        case 'c':
          result = await this.executeC(code, sessionDir);
          break;
        default:
          throw new Error(`Unsupported target language: ${targetLanguage}`);
      }
      
      return {
        ...result,
        sessionId,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      return {
        success: false,
        output: '',
        error: error.message,
        sessionId,
        timestamp: new Date().toISOString()
      };
    } finally {
      // Clean up temporary files
      try {
        await fs.remove(sessionDir);
      } catch (cleanupError) {
        console.error('Cleanup error:', cleanupError);
      }
    }
  }

  async executePython(code, sessionDir) {
    const filePath = path.join(sessionDir, 'main.py');
    await fs.writeFile(filePath, code);
    
    return new Promise((resolve, reject) => {
      const python = spawn('python', [filePath], {
        cwd: sessionDir,
        timeout: 10000,
        stdio: ['pipe', 'pipe', 'pipe']
      });
      
      let output = '';
      let error = '';
      
      python.stdout.on('data', (data) => {
        output += data.toString();
      });
      
      python.stderr.on('data', (data) => {
        error += data.toString();
      });
      
      python.on('close', (code) => {
        resolve({
          success: code === 0,
          output: output.trim(),
          error: error.trim(),
          exitCode: code
        });
      });
      
      python.on('error', (err) => {
        reject({
          success: false,
          error: err.message,
          output: '',
          exitCode: -1
        });
      });
    });
  }

  async executeJavaScript(code, sessionDir) {
    const filePath = path.join(sessionDir, 'main.js');
    await fs.writeFile(filePath, code);
    
    return new Promise((resolve, reject) => {
      const node = spawn('node', [filePath], {
        cwd: sessionDir,
        timeout: 10000,
        stdio: ['pipe', 'pipe', 'pipe']
      });
      
      let output = '';
      let error = '';
      
      node.stdout.on('data', (data) => {
        output += data.toString();
      });
      
      node.stderr.on('data', (data) => {
        error += data.toString();
      });
      
      node.on('close', (code) => {
        resolve({
          success: code === 0,
          output: output.trim(),
          error: error.trim(),
          exitCode: code
        });
      });
      
      node.on('error', (err) => {
        reject({
          success: false,
          error: err.message,
          output: '',
          exitCode: -1
        });
      });
    });
  }

  async executeC(code, sessionDir) {
    const sourcePath = path.join(sessionDir, 'main.c');
    const executablePath = path.join(sessionDir, 'main.exe');
    
    await fs.writeFile(sourcePath, code);
    
    return new Promise((resolve, reject) => {
      // Compile C code
      const gcc = spawn('gcc', ['-o', executablePath, sourcePath], {
        cwd: sessionDir,
        timeout: 10000,
        stdio: ['pipe', 'pipe', 'pipe']
      });
      
      let compileError = '';
      
      gcc.stderr.on('data', (data) => {
        compileError += data.toString();
      });
      
      gcc.on('close', (compileCode) => {
        if (compileCode !== 0) {
          resolve({
            success: false,
            output: '',
            error: compileError.trim(),
            exitCode: compileCode
          });
          return;
        }
        
        // Execute compiled program
        const exec = spawn(executablePath, {
          cwd: sessionDir,
          timeout: 10000,
          stdio: ['pipe', 'pipe', 'pipe']
        });
        
        let output = '';
        let error = '';
        
        exec.stdout.on('data', (data) => {
          output += data.toString();
        });
        
        exec.stderr.on('data', (data) => {
          error += data.toString();
        });
        
        exec.on('close', (code) => {
          resolve({
            success: code === 0,
            output: output.trim(),
            error: error.trim(),
            exitCode: code
          });
        });
        
        exec.on('error', (err) => {
          reject({
            success: false,
            error: err.message,
            output: '',
            exitCode: -1
          });
        });
      });
      
      gcc.on('error', (err) => {
        reject({
          success: false,
          error: err.message,
          output: '',
          exitCode: -1
        });
      });
    });
  }

  // Enhanced EktaLang to Python transpilation
  ektalangToPython(code) {
    let pythonCode = code;
    
    // More comprehensive transpilation rules
    const rules = [
      // Print statements
      { from: /chhap\s+(.+)/g, to: 'print($1)' },
      { from: /print\s+(.+)/g, to: 'print($1)' },
      
      // Function definitions
      { from: /kaj\s+(\w+)\s*\(([^)]*)\)\s*\{/g, to: 'def $1($2):' },
      { from: /function\s+(\w+)\s*\(([^)]*)\)\s*\{/g, to: 'def $1($2):' },
      
      // Return statements
      { from: /ferot\s+(.+)/g, to: 'return $1' },
      { from: /return\s+(.+)/g, to: 'return $1' },
      
      // Control flow
      { from: /jodi\s*\(([^)]+)\)\s*\{/g, to: 'if $1:' },
      { from: /if\s*\(([^)]+)\)\s*\{/g, to: 'if $1:' },
      { from: /naile\s*\{/g, to: 'else:' },
      { from: /else\s*\{/g, to: 'else:' },
      { from: /jotokkhon\s*\(([^)]+)\)\s*\{/g, to: 'while $1:' },
      { from: /while\s*\(([^)]+)\)\s*\{/g, to: 'while $1:' },
      { from: /jonno\s+(\w+)\s+in\s+(.+)\s*\{/g, to: 'for $1 in $2:' },
      { from: /for\s+(\w+)\s+in\s+(.+)\s*\{/g, to: 'for $1 in $2:' },
      
      // Variable declarations with types
      { from: /(\w+)\s*:\s*int\s*=/g, to: '$1 = int(' },
      { from: /(\w+)\s*:\s*str\s*=/g, to: '$1 = str(' },
      { from: /(\w+)\s*:\s*float\s*=/g, to: '$1 = float(' },
      { from: /(\w+)\s*:\s*bool\s*=/g, to: '$1 = bool(' },
      
      // Comments
      { from: /\/\/(.+)/g, to: '# $1' },
      { from: /\/\*([\s\S]*?)\*\//g, to: '"""$1"""' },
      
      // String concatenation
      { from: /"([^"]*)"\s*\+\s*(\w+)/g, to: 'f"$1{$2}"' },
      { from: /(\w+)\s*\+\s*"([^"]*)"/g, to: 'f"{$1}$2"' }
    ];
    
    rules.forEach(rule => {
      pythonCode = pythonCode.replace(rule.from, rule.to);
    });
    
    // Convert braces to proper indentation
    pythonCode = this.convertBracesToIndentation(pythonCode);
    
    return pythonCode;
  }

  // Enhanced EktaLang to JavaScript transpilation
  ektalangToJavaScript(code) {
    let jsCode = code;
    
    const rules = [
      // Print statements
      { from: /chhap\s+(.+)/g, to: 'console.log($1)' },
      { from: /print\s+(.+)/g, to: 'console.log($1)' },
      
      // Function definitions
      { from: /kaj\s+(\w+)\s*\(([^)]*)\)\s*\{/g, to: 'function $1($2) {' },
      { from: /function\s+(\w+)\s*\(([^)]*)\)\s*\{/g, to: 'function $1($2) {' },
      
      // Return statements
      { from: /ferot\s+(.+)/g, to: 'return $1' },
      { from: /return\s+(.+)/g, to: 'return $1' },
      
      // Control flow
      { from: /jodi\s*\(([^)]+)\)\s*\{/g, to: 'if ($1) {' },
      { from: /if\s*\(([^)]+)\)\s*\{/g, to: 'if ($1) {' },
      { from: /naile\s*\{/g, to: 'else {' },
      { from: /else\s*\{/g, to: 'else {' },
      { from: /jotokkhon\s*\(([^)]+)\)\s*\{/g, to: 'while ($1) {' },
      { from: /while\s*\(([^)]+)\)\s*\{/g, to: 'while ($1) {' },
      { from: /jonno\s+(\w+)\s+in\s+(.+)\s*\{/g, to: 'for (let $1 of $2) {' },
      { from: /for\s+(\w+)\s+in\s+(.+)\s*\{/g, to: 'for (let $1 of $2) {' },
      
      // Variable declarations
      { from: /(\w+)\s*:\s*(int|str|float|bool)/g, to: 'let $1' },
      
      // Comments
      { from: /\/\/(.+)/g, to: '// $1' },
      { from: /\/\*([\s\S]*?)\*\//g, to: '/*$1*/' }
    ];
    
    rules.forEach(rule => {
      jsCode = jsCode.replace(rule.from, rule.to);
    });
    
    return jsCode;
  }

  // Enhanced EktaLang to C transpilation
  ektalangToC(code) {
    let cCode = '#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\n';
    
    const rules = [
      // Print statements
      { from: /chhap\s+"([^"]*)"/g, to: 'printf("$1\\n");' },
      { from: /print\s+"([^"]*)"/g, to: 'printf("$1\\n");' },
      { from: /chhap\s+(\w+)/g, to: 'printf("%s\\n", $1);' },
      { from: /print\s+(\w+)/g, to: 'printf("%s\\n", $1);' },
      
      // Function definitions
      { from: /kaj\s+(\w+)\s*\(([^)]*)\)\s*\{/g, to: 'int $1($2) {' },
      { from: /function\s+(\w+)\s*\(([^)]*)\)\s*\{/g, to: 'int $1($2) {' },
      
      // Return statements
      { from: /ferot\s+(.+)/g, to: 'return $1;' },
      { from: /return\s+(.+)/g, to: 'return $1;' },
      
      // Control flow
      { from: /jodi\s*\(([^)]+)\)\s*\{/g, to: 'if ($1) {' },
      { from: /if\s*\(([^)]+)\)\s*\{/g, to: 'if ($1) {' },
      { from: /naile\s*\{/g, to: 'else {' },
      { from: /else\s*\{/g, to: 'else {' },
      { from: /jotokkhon\s*\(([^)]+)\)\s*\{/g, to: 'while ($1) {' },
      { from: /while\s*\(([^)]+)\)\s*\{/g, to: 'while ($1) {' },
      
      // Variable declarations
      { from: /(\w+)\s*:\s*int/g, to: 'int $1' },
      { from: /(\w+)\s*:\s*str/g, to: 'char* $1' },
      { from: /(\w+)\s*:\s*float/g, to: 'float $1' },
      { from: /(\w+)\s*:\s*bool/g, to: 'int $1' },
      
      // Comments
      { from: /\/\/(.+)/g, to: '// $1' },
      { from: /\/\*([\s\S]*?)\*\//g, to: '/*$1*/' }
    ];
    
    rules.forEach(rule => {
      code = code.replace(rule.from, rule.to);
    });
    
    cCode += code;
    cCode += '\n\nint main() {\n    // Your code here\n    return 0;\n}';
    
    return cCode;
  }

  convertBracesToIndentation(code) {
    const lines = code.split('\n');
    let result = [];
    let indentLevel = 0;
    const indentSize = 4;
    
    for (let line of lines) {
      const trimmedLine = line.trim();
      
      if (trimmedLine.includes('}')) {
        indentLevel = Math.max(0, indentLevel - 1);
      }
      
      if (trimmedLine) {
        result.push(' '.repeat(indentLevel * indentSize) + trimmedLine);
      } else {
        result.push('');
      }
      
      if (trimmedLine.includes('{') || trimmedLine.endsWith(':')) {
        indentLevel++;
      }
    }
    
    return result.join('\n');
  }
}

module.exports = EktaLangTranspiler;
