const express = require('express');
const EktaLangTranspiler = require('../services/transpiler');
const router = express.Router();

// Initialize transpiler service
const transpiler = new EktaLangTranspiler();

// Routes
router.post('/transpile', async (req, res) => {
  try {
    const { code, targetLanguage } = req.body;
    
    if (!code) {
      return res.status(400).json({ error: 'Code is required' });
    }
    
    let result;
    switch (targetLanguage) {
      case 'python':
        result = await transpiler.transpileToPython(code);
        break;
      case 'javascript':
        result = await transpiler.transpileToJavaScript(code);
        break;
      case 'c':
        result = await transpiler.transpileToC(code);
        break;
      default:
        return res.status(400).json({ error: 'Invalid target language' });
    }
    
    res.json(result);
  } catch (error) {
    console.error('Transpilation error:', error);
    res.status(500).json({ error: 'Transpilation failed' });
  }
});

router.post('/execute', async (req, res) => {
  try {
    const { code, targetLanguage } = req.body;
    
    if (!code) {
      return res.status(400).json({ error: 'Code is required' });
    }
    
    const result = await transpiler.executeCode(code, targetLanguage);
    res.json(result);
  } catch (error) {
    console.error('Execution error:', error);
    res.status(500).json({ error: 'Code execution failed' });
  }
});

router.post('/transpile-and-execute', async (req, res) => {
  try {
    const { ektalangCode, targetLanguage } = req.body;
    
    if (!ektalangCode) {
      return res.status(400).json({ error: 'EktaLang code is required' });
    }
    
    // First transpile
    let transpiledCode;
    switch (targetLanguage) {
      case 'python':
        transpiledCode = await transpiler.transpileToPython(ektalangCode);
        break;
      case 'javascript':
        transpiledCode = await transpiler.transpileToJavaScript(ektalangCode);
        break;
      case 'c':
        transpiledCode = await transpiler.transpileToC(ektalangCode);
        break;
      default:
        return res.status(400).json({ error: 'Invalid target language' });
    }
    
    if (!transpiledCode.success) {
      return res.json({
        transpiled: transpiledCode,
        execution: {
          success: false,
          output: '',
          error: transpiledCode.error
        }
      });
    }
    
    // Then execute
    const executionResult = await transpiler.executeCode(transpiledCode.code, targetLanguage);
    
    res.json({
      transpiled: transpiledCode,
      execution: executionResult
    });
  } catch (error) {
    console.error('Transpile and execute error:', error);
    res.status(500).json({ error: 'Transpilation and execution failed' });
  }
});

// Get all transpiled versions
router.post('/transpile-all', async (req, res) => {
  try {
    const { code } = req.body;
    
    if (!code) {
      return res.status(400).json({ error: 'Code is required' });
    }
    
    const [pythonResult, jsResult, cResult] = await Promise.all([
      transpiler.transpileToPython(code),
      transpiler.transpileToJavaScript(code),
      transpiler.transpileToC(code)
    ]);
    
    res.json({
      python: pythonResult,
      javascript: jsResult,
      c: cResult
    });
  } catch (error) {
    console.error('Transpile all error:', error);
    res.status(500).json({ error: 'Transpilation failed' });
  }
});

// Health check for transpiler
router.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    service: 'EktaLang Transpiler',
    timestamp: new Date().toISOString(),
    supportedLanguages: ['python', 'javascript', 'c']
  });
});

module.exports = router;