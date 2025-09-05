const mongoose = require('mongoose');

const codeExampleSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  code: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: ['syntax', 'function', 'class', 'async', 'module', 'advanced']
  },
  difficulty: {
    type: String,
    required: true,
    enum: ['beginner', 'intermediate', 'advanced']
  },
  tags: [String],
  explanation: {
    type: String,
    required: true
  },
  output: String,
  transpiledCode: {
    python: String,
    javascript: String,
    c: String
  },
  isInteractive: {
    type: Boolean,
    default: true
  },
  runCount: {
    type: Number,
    default: 0
  },
  successRate: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Index for better query performance
codeExampleSchema.index({ category: 1, difficulty: 1 });
codeExampleSchema.index({ tags: 1 });

module.exports = mongoose.model('CodeExample', codeExampleSchema);
