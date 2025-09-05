const mongoose = require('mongoose');

const exerciseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  solution: {
    type: String,
    required: true
  },
  testCases: [{
    input: String,
    expectedOutput: String
  }]
});

const exampleSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  code: {
    type: String,
    required: true
  },
  explanation: {
    type: String,
    required: true
  },
  output: String
});

const lessonSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  category: {
    type: String,
    required: true,
    enum: ['introduction', 'basics', 'functions', 'classes', 'advanced', 'async', 'modules']
  },
  difficulty: {
    type: String,
    required: true,
    enum: ['beginner', 'intermediate', 'advanced']
  },
  description: {
    type: String,
    required: true
  },
  content: {
    type: String,
    required: true
  },
  examples: [exampleSchema],
  exercises: [exerciseSchema],
  prerequisites: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Lesson'
  }],
  estimatedTime: {
    type: Number, // in minutes
    default: 30
  },
  tags: [String],
  isPublished: {
    type: Boolean,
    default: true
  },
  order: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Index for better query performance
lessonSchema.index({ category: 1, difficulty: 1, order: 1 });
lessonSchema.index({ slug: 1 });

module.exports = mongoose.model('Lesson', lessonSchema);