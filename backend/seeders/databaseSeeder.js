const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Lesson = require('../models/Lesson');
const CodeExample = require('../models/CodeExample');

// Connect to database
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ektalang-platform');

const seedData = {
  users: [], // No demo users - all real users
  
  lessons: [
    {
      title: 'EktaLang Introduction',
      slug: 'ektalang-introduction',
      category: 'introduction',
      difficulty: 'beginner',
      description: 'Learn the basics of EktaLang programming language',
      content: `# EktaLang Introduction

EktaLang is a modern programming language designed for Bengali speakers. It combines the power of traditional programming with the familiarity of Bengali language.

## Key Features
- Bengali keywords and syntax
- Multi-backend transpilation (Python, JavaScript, C)
- Easy to learn and use
- Production-ready applications

## Your First Program
\`\`\`ektalang
chhap "Hello, EktaLang!"
\`\`\`

This will output: Hello, EktaLang!`,
      examples: [
        {
          title: 'Hello World',
          code: `chhap "Hello, EktaLang!"`,
          explanation: 'The chhap keyword is used to print output to the console.'
        }
      ],
      exercises: [
        {
          title: 'Print Your Name',
          description: 'Use chhap to print your name',
          solution: `chhap "Md Shamim Hossain"`
        }
      ]
    },
    {
      title: 'Variables and Data Types',
      slug: 'variables-data-types',
      category: 'basics',
      difficulty: 'beginner',
      description: 'Learn how to declare variables and work with different data types',
      content: `# Variables and Data Types

In EktaLang, you can declare variables without specifying types. The language automatically determines the data type.

## Variable Declaration
\`\`\`ektalang
name = "EktaLang"
age = 25
isActive = true
\`\`\`

## Data Types
- String: Text data
- Number: Numeric data
- Boolean: True/False values
- Array: Collection of items
- Object: Key-value pairs`,
      examples: [
        {
          title: 'Basic Variables',
          code: `name = "Md Shamim Hossain"
age = 25
isStudent = true
chhap "Name: " + name
chhap "Age: " + age
chhap "Is Student: " + isStudent`,
          explanation: 'Variables are declared using the assignment operator (=)'
        }
      ]
    }
  ]
};

async function seedDatabase() {
  try {
    console.log('🌱 Starting database seeding...');
    
    // Clear existing data
    await User.deleteMany({});
    await Lesson.deleteMany({});
    await CodeExample.deleteMany({});
    
    // Seed users (only if there are any)
    if (seedData.users.length > 0) {
      console.log('👥 Seeding users...');
      for (const userData of seedData.users) {
        const hashedPassword = await bcrypt.hash(userData.password, 12);
        const user = new User({
          ...userData,
          password: hashedPassword
        });
        await user.save();
      }
    } else {
      console.log('👥 No demo users to seed - using real user registration');
    }
    
    // Seed lessons
    console.log('📚 Seeding lessons...');
    for (const lessonData of seedData.lessons) {
      const lesson = new Lesson(lessonData);
      await lesson.save();
    }
    
    console.log('✅ Database seeded successfully!');
    console.log('📚 Lessons and examples loaded');
    console.log('👥 Ready for real user registration');
    
  } catch (error) {
    console.error('❌ Seeding failed:', error);
  } finally {
    mongoose.connection.close();
  }
}

if (require.main === module) {
  seedDatabase();
}

module.exports = seedDatabase;
