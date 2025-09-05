#!/bin/bash

echo "🚀 Setting up EktaLang Learning Platform..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check if MongoDB is running
if ! command -v mongod &> /dev/null; then
    echo "⚠️  MongoDB is not installed. Please install MongoDB or use Docker."
    echo "   Docker command: docker run -d -p 27017:27017 --name mongodb mongo:latest"
fi

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
npm install

# Install backend dependencies
echo "📦 Installing backend dependencies..."
cd backend
npm install
cd ..

# Create environment file
echo "⚙️  Setting up environment variables..."
if [ ! -f backend/.env ]; then
    cp backend/env.example backend/.env
    echo "✅ Created backend/.env file. Please edit it with your configuration."
else
    echo "✅ backend/.env already exists."
fi

# Create necessary directories
echo "📁 Creating necessary directories..."
mkdir -p backend/temp
mkdir -p backend/uploads

# Set permissions
chmod +x backend/temp
chmod +x backend/uploads

echo ""
echo "🎉 Setup complete!"
echo ""
echo "Next steps:"
echo "1. Edit backend/.env with your MongoDB URI and JWT secret"
echo "2. Start MongoDB (if not already running)"
echo "3. Run 'npm run dev:full' to start both frontend and backend"
echo "4. Open http://localhost:3000 in your browser"
echo ""
echo "Happy coding with EktaLang! 🚀"
