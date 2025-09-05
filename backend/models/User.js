const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    minlength: 3,
    maxlength: 30
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  profile: {
    firstName: String,
    lastName: String,
    avatar: String,
    bio: String,
    level: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced'],
      default: 'beginner'
    },
    role: {
      type: String,
      enum: ['student', 'teacher', 'admin'],
      default: 'student'
    },
    teacherInfo: {
      subject: String,
      experience: Number,
      qualifications: [String],
      isVerified: {
        type: Boolean,
        default: false
      }
    },
    adminInfo: {
      permissions: [String],
      lastLogin: Date,
      isActive: {
        type: Boolean,
        default: true
      }
    }
  },
  progress: {
    completedLessons: [{
      lessonId: String,
      completedAt: Date,
      score: Number
    }],
    totalScore: {
      type: Number,
      default: 0
    },
    streak: {
      type: Number,
      default: 0
    },
    lastActive: Date
  },
  savedCode: [{
    title: String,
    code: String,
    language: String,
    createdAt: Date,
    tags: [String]
  }],
  preferences: {
    theme: {
      type: String,
      enum: ['light', 'dark'],
      default: 'light'
    },
    fontSize: {
      type: String,
      enum: ['small', 'medium', 'large'],
      default: 'medium'
    },
    autoSave: {
      type: Boolean,
      default: true
    }
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// Update last active
userSchema.methods.updateLastActive = function() {
  this.progress.lastActive = new Date();
  return this.save();
};

// Add completed lesson
userSchema.methods.addCompletedLesson = function(lessonId, score = 0) {
  const existingLesson = this.progress.completedLessons.find(
    lesson => lesson.lessonId === lessonId
  );
  
  if (existingLesson) {
    existingLesson.score = Math.max(existingLesson.score, score);
    existingLesson.completedAt = new Date();
  } else {
    this.progress.completedLessons.push({
      lessonId,
      completedAt: new Date(),
      score
    });
  }
  
  this.progress.totalScore += score;
  return this.save();
};

module.exports = mongoose.model('User', userSchema);
