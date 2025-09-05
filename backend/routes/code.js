const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const router = express.Router();

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

// Save code snippet
router.post('/save', authenticateToken, async (req, res) => {
  try {
    const { title, code, language, tags } = req.body;

    if (!title || !code) {
      return res.status(400).json({ error: 'Title and code are required' });
    }

    const user = await User.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const codeSnippet = {
      title,
      code,
      language: language || 'ektalang',
      createdAt: new Date(),
      tags: tags || []
    };

    user.savedCode.push(codeSnippet);
    await user.save();

    res.json({
      message: 'Code saved successfully',
      snippet: codeSnippet
    });
  } catch (error) {
    console.error('Save code error:', error);
    res.status(500).json({ error: 'Failed to save code' });
  }
});

// Get user's saved code snippets
router.get('/saved', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select('savedCode');
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      snippets: user.savedCode.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    });
  } catch (error) {
    console.error('Get saved code error:', error);
    res.status(500).json({ error: 'Failed to fetch saved code' });
  }
});

// Update saved code snippet
router.put('/saved/:snippetId', authenticateToken, async (req, res) => {
  try {
    const { snippetId } = req.params;
    const { title, code, language, tags } = req.body;

    const user = await User.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const snippet = user.savedCode.id(snippetId);
    if (!snippet) {
      return res.status(404).json({ error: 'Code snippet not found' });
    }

    if (title !== undefined) snippet.title = title;
    if (code !== undefined) snippet.code = code;
    if (language !== undefined) snippet.language = language;
    if (tags !== undefined) snippet.tags = tags;

    await user.save();

    res.json({
      message: 'Code snippet updated successfully',
      snippet
    });
  } catch (error) {
    console.error('Update code error:', error);
    res.status(500).json({ error: 'Failed to update code snippet' });
  }
});

// Delete saved code snippet
router.delete('/saved/:snippetId', authenticateToken, async (req, res) => {
  try {
    const { snippetId } = req.params;

    const user = await User.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const snippet = user.savedCode.id(snippetId);
    if (!snippet) {
      return res.status(404).json({ error: 'Code snippet not found' });
    }

    snippet.remove();
    await user.save();

    res.json({
      message: 'Code snippet deleted successfully'
    });
  } catch (error) {
    console.error('Delete code error:', error);
    res.status(500).json({ error: 'Failed to delete code snippet' });
  }
});

// Get code snippet by ID
router.get('/saved/:snippetId', authenticateToken, async (req, res) => {
  try {
    const { snippetId } = req.params;

    const user = await User.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const snippet = user.savedCode.id(snippetId);
    if (!snippet) {
      return res.status(404).json({ error: 'Code snippet not found' });
    }

    res.json({ snippet });
  } catch (error) {
    console.error('Get code snippet error:', error);
    res.status(500).json({ error: 'Failed to fetch code snippet' });
  }
});

// Search saved code snippets
router.get('/search', authenticateToken, async (req, res) => {
  try {
    const { q, language, tags } = req.query;

    const user = await User.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    let snippets = user.savedCode;

    // Filter by search query
    if (q) {
      const query = q.toLowerCase();
      snippets = snippets.filter(snippet => 
        snippet.title.toLowerCase().includes(query) ||
        snippet.code.toLowerCase().includes(query)
      );
    }

    // Filter by language
    if (language) {
      snippets = snippets.filter(snippet => snippet.language === language);
    }

    // Filter by tags
    if (tags) {
      const tagArray = tags.split(',');
      snippets = snippets.filter(snippet => 
        tagArray.some(tag => snippet.tags.includes(tag.trim()))
      );
    }

    res.json({
      snippets: snippets.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    });
  } catch (error) {
    console.error('Search code error:', error);
    res.status(500).json({ error: 'Failed to search code snippets' });
  }
});

module.exports = router;
