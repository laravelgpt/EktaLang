# 🚀 EktaLang Learning Platform

**A comprehensive W3Schools-style interactive learning platform for the EktaLang programming language**

[![Version](https://img.shields.io/badge/version-v1.0-blue.svg)](https://github.com/laravelgpt/EktaLang/releases/tag/v1.0)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Developed by](https://img.shields.io/badge/developed%20by-Md%20Shamim%20Hossain-orange.svg)](https://github.com/laravelgpt)

## 📖 About EktaLang

EktaLang is a modern programming language designed for Bengali speakers, combining the power of traditional programming with the familiarity of Bengali language. This platform provides a complete learning environment with interactive lessons, real-time code execution, and multi-backend transpilation.

## ✨ Features

### 🎓 **Interactive Learning Platform**
- **Structured Lessons**: Step-by-step learning path from beginner to advanced
- **Real-time Code Execution**: Execute EktaLang code with actual transpiler
- **Multi-Backend Support**: Transpile to Python, JavaScript, and C
- **Interactive Playground**: Code editor with syntax highlighting
- **Progress Tracking**: Track learning progress and achievements

### 🔐 **Complete Authentication System**
- **User Registration**: Real user account creation with validation
- **Secure Login**: JWT-based authentication system
- **Password Reset**: Complete password reset workflow
- **Social Login Ready**: Google, GitHub, Facebook integration
- **Role-Based Access**: Student and Teacher roles

### 🎨 **Modern UI/UX**
- **Responsive Design**: Perfect on all devices (mobile, tablet, desktop)
- **Dark/Light Theme**: System preference detection
- **Smooth Animations**: Framer Motion animations
- **Glass-morphism Effects**: Modern design elements
- **Accessibility**: Full keyboard navigation and screen reader support

### 🏗️ **Production Ready**
- **Docker Support**: Complete containerization
- **Build System**: Automated build and deployment
- **Database Seeding**: Automated data population
- **Health Monitoring**: API health checks
- **Error Handling**: Comprehensive error management

## 🛠️ Technology Stack

### **Frontend**
- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Animation library
- **Monaco Editor**: Code editor with syntax highlighting
- **React Hot Toast**: Notification system

### **Backend**
- **Node.js**: JavaScript runtime
- **Express.js**: Web framework
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB object modeling
- **JWT**: Authentication tokens
- **bcryptjs**: Password hashing
- **WebSocket**: Real-time communication

### **Development Tools**
- **Docker**: Containerization
- **PM2**: Process management
- **Nodemon**: Development auto-restart
- **ESLint**: Code linting
- **Prettier**: Code formatting

## 🚀 Quick Start

### **Prerequisites**
- Node.js 18+ 
- MongoDB 6.0+
- Git

### **Installation**

1. **Clone the repository**
```bash
git clone https://github.com/laravelgpt/EktaLang.git
cd EktaLang
```

2. **Install dependencies**
```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

3. **Environment Setup**
```bash
# Copy environment files
cp backend/.env.example backend/.env

# Edit backend/.env with your configuration
MONGODB_URI=mongodb://localhost:27017/ektalang-platform
JWT_SECRET=your-super-secure-jwt-secret-key
NODE_ENV=development
```

4. **Database Setup**
```bash
# Start MongoDB (if not running)
# Windows: Start MongoDB service
# macOS: brew services start mongodb-community
# Linux: sudo systemctl start mongod

# Seed the database
cd backend
npm run seed
cd ..
```

5. **Start Development Servers**
```bash
# Start both frontend and backend
npm run dev:full

# Or start individually
npm run dev          # Frontend (port 3000)
npm run backend      # Backend (port 3001)
```

6. **Access the Platform**
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **Health Check**: http://localhost:3001/api/health

## 📱 Usage

### **User Registration**
1. Go to http://localhost:3000/auth/register
2. Fill out the registration form
3. Choose your role (Student or Teacher)
4. Create a strong password
5. Agree to terms and conditions
6. Create your account

### **User Login**
1. Go to http://localhost:3000/auth/login
2. Enter your email and password
3. Click "Sign in" to authenticate
4. Access your personalized dashboard

### **Learning EktaLang**
1. Navigate to the Learning section
2. Start with the Introduction lesson
3. Follow the structured learning path
4. Practice in the Code Playground
5. Track your progress

### **Code Playground**
1. Go to the Playground section
2. Write EktaLang code
3. Click "Run" to execute
4. View transpiled output (Python, JavaScript, C)
5. See real execution results

## 🏗️ Build & Deployment

### **Development Build**
```bash
npm run build:full
```

### **Production Deployment**
```bash
# Build for production
npm run build:full

# Start production server
npm run start:prod
```

### **Docker Deployment**
```bash
# Build Docker containers
npm run docker:build

# Start with Docker Compose
npm run docker:up

# Stop containers
npm run docker:down
```

### **PM2 Deployment**
```bash
# Start with PM2
pm2 start ecosystem.config.js

# Monitor processes
pm2 monit

# Restart services
pm2 restart ecosystem.config.js
```

## 📁 Project Structure

```
EktaLang/
├── app/                          # Next.js App Router
│   ├── auth/                     # Authentication pages
│   │   ├── login/               # Login page
│   │   ├── register/            # Registration page
│   │   └── forgot-password/     # Password reset
│   ├── learn/                   # Learning platform
│   ├── playground/              # Code playground
│   ├── docs/                    # Documentation
│   └── admin/                   # Admin dashboard
├── components/                   # React components
│   ├── ui/                      # UI components
│   ├── AuthProvider.tsx         # Authentication context
│   ├── EnhancedLayout.tsx       # Main layout
│   └── ThemeProvider.tsx        # Theme context
├── backend/                      # Backend server
│   ├── models/                  # Database models
│   ├── routes/                  # API routes
│   ├── seeders/                 # Database seeders
│   ├── middleware/              # Express middleware
│   └── server.js                # Main server file
├── public/                       # Static assets
├── build.js                      # Build system
├── docker-compose.yml            # Docker configuration
├── ecosystem.config.js           # PM2 configuration
└── README.md                     # This file
```

## 🔧 Configuration

### **Environment Variables**

#### **Backend (.env)**
```env
NODE_ENV=production
PORT=3001
MONGODB_URI=mongodb://localhost:27017/ektalang-platform
JWT_SECRET=your-super-secure-jwt-secret-key
JWT_EXPIRES_IN=7d
BCRYPT_ROUNDS=12
```

#### **Social Login (Optional)**
```env
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret
FACEBOOK_APP_ID=your-facebook-app-id
FACEBOOK_APP_SECRET=your-facebook-app-secret
```

### **Database Configuration**
- **MongoDB**: Default connection to localhost:27017
- **Database Name**: ektalang-platform
- **Collections**: users, lessons, codeexamples

## 🧪 Testing

### **Run Tests**
```bash
# Backend tests
cd backend
npm test

# Frontend tests (if configured)
npm test
```

### **API Testing**
```bash
# Health check
curl http://localhost:3001/api/health

# User registration
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"Test123!","firstName":"Test","lastName":"User","role":"student"}'
```

## 📊 API Documentation

### **Authentication Endpoints**

#### **POST /api/auth/register**
Register a new user
```json
{
  "username": "string",
  "email": "string",
  "password": "string",
  "firstName": "string",
  "lastName": "string",
  "role": "student|teacher"
}
```

#### **POST /api/auth/login**
Login user
```json
{
  "email": "string",
  "password": "string"
}
```

#### **GET /api/auth/profile**
Get user profile (requires authentication)

### **Learning Endpoints**

#### **GET /api/lessons**
Get all lessons

#### **GET /api/lessons/:id**
Get specific lesson

#### **POST /api/transpiler/transpile-and-execute**
Execute EktaLang code
```json
{
  "code": "string",
  "language": "python|javascript|c"
}
```

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**
```bash
git checkout -b feature/amazing-feature
```
3. **Commit your changes**
```bash
git commit -m 'Add amazing feature'
```
4. **Push to the branch**
```bash
git push origin feature/amazing-feature
```
5. **Open a Pull Request**

### **Development Guidelines**
- Follow TypeScript best practices
- Use ESLint and Prettier for code formatting
- Write meaningful commit messages
- Add tests for new features
- Update documentation

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Developer

**Md Shamim Hossain**
- GitHub: [@laravelgpt](https://github.com/laravelgpt)
- Email: [Contact Developer](mailto:developer@example.com)

## 🙏 Acknowledgments

- **EktaLang Community**: For the amazing programming language
- **Open Source Contributors**: For the incredible tools and libraries
- **Beta Testers**: For valuable feedback and testing

## 📈 Roadmap

### **Version 1.1 (Coming Soon)**
- [ ] Social login implementation
- [ ] Advanced code examples
- [ ] User progress analytics
- [ ] Mobile app (React Native)

### **Version 1.2 (Future)**
- [ ] AI-powered code suggestions
- [ ] Collaborative coding
- [ ] Advanced transpiler features
- [ ] Plugin system

## 🐛 Bug Reports

Found a bug? Please report it:
1. Check existing issues
2. Create a new issue with detailed description
3. Include steps to reproduce
4. Add screenshots if applicable

## 💡 Feature Requests

Have an idea? We'd love to hear it:
1. Check existing feature requests
2. Create a new issue with "enhancement" label
3. Describe the feature in detail
4. Explain the use case

## 📞 Support

Need help? Get in touch:
- **Documentation**: Check this README and code comments
- **Issues**: Create a GitHub issue
- **Email**: [developer@example.com](mailto:developer@example.com)

---

**⭐ Star this repository if you find it helpful!**

**🚀 Happy coding with EktaLang!**

---

*Developed with ❤️ by Md Shamim Hossain*