const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Lesson = require('../models/Lesson');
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

// Get user progress
router.get('/', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select('progress');
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      progress: user.progress
    });
  } catch (error) {
    console.error('Get progress error:', error);
    res.status(500).json({ error: 'Failed to fetch progress' });
  }
});

// Complete a lesson
router.post('/complete-lesson', authenticateToken, async (req, res) => {
  try {
    const { lessonId, score } = req.body;

    if (!lessonId) {
      return res.status(400).json({ error: 'Lesson ID is required' });
    }

    const user = await User.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Add completed lesson
    await user.addCompletedLesson(lessonId, score || 0);

    // Update lesson stats
    const lesson = await Lesson.findOne({ slug: lessonId });
    if (lesson) {
      await lesson.updateStats(score || 0);
    }

    res.json({
      message: 'Lesson completed successfully',
      progress: user.progress
    });
  } catch (error) {
    console.error('Complete lesson error:', error);
    res.status(500).json({ error: 'Failed to complete lesson' });
  }
});

// Update user streak
router.post('/update-streak', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const today = new Date();
    const lastActive = user.progress.lastActive;
    
    if (lastActive) {
      const daysDiff = Math.floor((today - lastActive) / (1000 * 60 * 60 * 24));
      
      if (daysDiff === 1) {
        // Consecutive day
        user.progress.streak += 1;
      } else if (daysDiff > 1) {
        // Streak broken
        user.progress.streak = 1;
      }
      // If daysDiff === 0, same day, don't change streak
    } else {
      // First time
      user.progress.streak = 1;
    }

    user.progress.lastActive = today;
    await user.save();

    res.json({
      message: 'Streak updated successfully',
      streak: user.progress.streak
    });
  } catch (error) {
    console.error('Update streak error:', error);
    res.status(500).json({ error: 'Failed to update streak' });
  }
});

// Get leaderboard
router.get('/leaderboard', async (req, res) => {
  try {
    const { limit = 10 } = req.query;

    const users = await User.find({ isActive: true })
      .select('username profile.progress.totalScore progress.streak')
      .sort({ 'progress.totalScore': -1 })
      .limit(parseInt(limit));

    const leaderboard = users.map((user, index) => ({
      rank: index + 1,
      username: user.username,
      totalScore: user.progress.totalScore,
      streak: user.progress.streak,
      level: user.profile.level
    }));

    res.json({
      leaderboard
    });
  } catch (error) {
    console.error('Get leaderboard error:', error);
    res.status(500).json({ error: 'Failed to fetch leaderboard' });
  }
});

// Get user statistics
router.get('/stats', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const totalLessons = await Lesson.countDocuments({ isPublished: true });
    const completedLessons = user.progress.completedLessons.length;
    const completionRate = totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0;

    const stats = {
      totalScore: user.progress.totalScore,
      streak: user.progress.streak,
      completedLessons,
      totalLessons,
      completionRate: Math.round(completionRate * 100) / 100,
      level: user.profile.level,
      joinedDate: user.createdAt
    };

    res.json({ stats });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ error: 'Failed to fetch statistics' });
  }
});

// Get lesson completion status
router.get('/lesson-status/:lessonId', authenticateToken, async (req, res) => {
  try {
    const { lessonId } = req.params;

    const user = await User.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const completedLesson = user.progress.completedLessons.find(
      lesson => lesson.lessonId === lessonId
    );

    res.json({
      isCompleted: !!completedLesson,
      score: completedLesson ? completedLesson.score : 0,
      completedAt: completedLesson ? completedLesson.completedAt : null
    });
  } catch (error) {
    console.error('Get lesson status error:', error);
    res.status(500).json({ error: 'Failed to fetch lesson status' });
  }
});

module.exports = router;
