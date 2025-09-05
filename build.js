#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs-extra');
const path = require('path');

console.log('🚀 EktaLang Platform Build System');
console.log('=====================================\n');

// Build configuration
const config = {
  frontend: {
    buildCommand: 'npm run build',
    outputDir: '.next',
    staticDir: 'public'
  },
  backend: {
    buildCommand: 'npm run build',
    outputDir: 'dist',
    staticDir: 'public'
  },
  database: {
    seedCommand: 'npm run seed',
    backupCommand: 'npm run backup'
  }
};

// Colors for console output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function execCommand(command, cwd = process.cwd()) {
  try {
    log(`Executing: ${command}`, 'cyan');
    execSync(command, { 
      cwd, 
      stdio: 'inherit',
      env: { ...process.env, NODE_ENV: 'production' }
    });
    return true;
  } catch (error) {
    log(`Error executing command: ${command}`, 'red');
    log(error.message, 'red');
    return false;
  }
}

async function buildFrontend() {
  log('\n📦 Building Frontend...', 'blue');
  
  // Install dependencies
  if (!execCommand('npm install', process.cwd())) {
    throw new Error('Frontend dependency installation failed');
  }
  
  // Build Next.js app
  if (!execCommand(config.frontend.buildCommand, process.cwd())) {
    throw new Error('Frontend build failed');
  }
  
  log('✅ Frontend build completed', 'green');
}

async function buildBackend() {
  log('\n🔧 Building Backend...', 'blue');
  
  // Install dependencies
  if (!execCommand('npm install', path.join(process.cwd(), 'backend'))) {
    throw new Error('Backend dependency installation failed');
  }
  
  // Build backend (if build script exists)
  const backendPackageJson = path.join(process.cwd(), 'backend', 'package.json');
  if (fs.existsSync(backendPackageJson)) {
    const packageJson = JSON.parse(fs.readFileSync(backendPackageJson, 'utf8'));
    if (packageJson.scripts && packageJson.scripts.build) {
      if (!execCommand(config.backend.buildCommand, path.join(process.cwd(), 'backend'))) {
        throw new Error('Backend build failed');
      }
    }
  }
  
  log('✅ Backend build completed', 'green');
}

async function seedDatabase() {
  log('\n🌱 Seeding Database...', 'blue');
  
  // Run database seeder
  if (!execCommand(config.database.seedCommand, path.join(process.cwd(), 'backend'))) {
    log('⚠️  Database seeding failed, continuing...', 'yellow');
  } else {
    log('✅ Database seeded successfully', 'green');
  }
}

async function createProductionConfig() {
  log('\n⚙️  Creating Production Configuration...', 'blue');
  
  // Create production environment file
  const envContent = `# Production Environment Configuration
NODE_ENV=production
PORT=3001
FRONTEND_URL=https://your-domain.com

# Database
MONGODB_URI=mongodb://localhost:27017/ektalang-platform-prod

# JWT
JWT_SECRET=your-super-secure-jwt-secret-key-here
JWT_EXPIRES_IN=7d

# Social Login
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret
FACEBOOK_APP_ID=your-facebook-app-id
FACEBOOK_APP_SECRET=your-facebook-app-secret

# Email (Optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# File Upload
MAX_FILE_SIZE=10485760
UPLOAD_PATH=./uploads

# Security
BCRYPT_ROUNDS=12
RATE_LIMIT_WINDOW=15
RATE_LIMIT_MAX=100
`;

  fs.writeFileSync(path.join(process.cwd(), 'backend', '.env.production'), envContent);
  
  // Create production Next.js config
  const nextConfigContent = `/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  images: {
    domains: ['localhost', 'your-domain.com'],
  },
  async rewrites() {
    return [
      {
        source: '/api/backend/:path*',
        destination: process.env.BACKEND_URL || 'http://localhost:3001/api/:path*',
      },
    ];
  },
  env: {
    CUSTOM_KEY: process.env.CUSTOM_KEY,
  },
};

module.exports = nextConfig;
`;

  fs.writeFileSync(path.join(process.cwd(), 'next.config.production.js'), nextConfigContent);
  
  log('✅ Production configuration created', 'green');
}

async function createDockerFiles() {
  log('\n🐳 Creating Docker Configuration...', 'blue');
  
  // Dockerfile for frontend
  const frontendDockerfile = `FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Install dependencies based on the preferred package manager
COPY package.json package-lock.json* ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Build the application
RUN npm run build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public

# Set the correct permission for prerender cache
RUN mkdir .next
RUN chown nextjs:nodejs .next

# Automatically leverage output traces to reduce image size
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

CMD ["node", "server.js"]
`;

  fs.writeFileSync(path.join(process.cwd(), 'Dockerfile.frontend'), frontendDockerfile);
  
  // Dockerfile for backend
  const backendDockerfile = `FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy source code
COPY . .

# Create uploads directory
RUN mkdir -p uploads

# Expose port
EXPOSE 3001

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \\
  CMD node healthcheck.js

# Start the application
CMD ["npm", "start"]
`;

  fs.writeFileSync(path.join(process.cwd(), 'backend', 'Dockerfile'), backendDockerfile);
  
  // Docker Compose
  const dockerComposeContent = `version: '3.8'

services:
  frontend:
    build:
      context: .
      dockerfile: Dockerfile.frontend
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - BACKEND_URL=http://backend:3001
    depends_on:
      - backend
    networks:
      - ektalang-network

  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    ports:
      - "3001:3001"
    environment:
      - NODE_ENV=production
      - MONGODB_URI=mongodb://mongo:27017/ektalang-platform
    depends_on:
      - mongo
    volumes:
      - ./uploads:/app/uploads
    networks:
      - ektalang-network

  mongo:
    image: mongo:6.0
    ports:
      - "27017:27017"
    volumes:
      - mongo-data:/data/db
    networks:
      - ektalang-network

volumes:
  mongo-data:

networks:
  ektalang-network:
    driver: bridge
`;

  fs.writeFileSync(path.join(process.cwd(), 'docker-compose.yml'), dockerComposeContent);
  
  log('✅ Docker configuration created', 'green');
}

async function createDeploymentScripts() {
  log('\n🚀 Creating Deployment Scripts...', 'blue');
  
  // PM2 ecosystem file
  const pm2Ecosystem = `module.exports = {
  apps: [
    {
      name: 'ektalang-frontend',
      script: 'npm',
      args: 'start',
      cwd: './',
      instances: 'max',
      exec_mode: 'cluster',
      env: {
        NODE_ENV: 'production',
        PORT: 3000
      }
    },
    {
      name: 'ektalang-backend',
      script: 'server.js',
      cwd: './backend',
      instances: 'max',
      exec_mode: 'cluster',
      env: {
        NODE_ENV: 'production',
        PORT: 3001
      }
    }
  ]
};
`;

  fs.writeFileSync(path.join(process.cwd(), 'ecosystem.config.js'), pm2Ecosystem);
  
  // Deployment script
  const deployScript = `#!/bin/bash

echo "🚀 Deploying EktaLang Platform..."

# Pull latest code
git pull origin main

# Install dependencies
npm install
cd backend && npm install && cd ..

# Build applications
npm run build
cd backend && npm run build && cd ..

# Seed database
cd backend && npm run seed && cd ..

# Restart services
pm2 restart ecosystem.config.js

echo "✅ Deployment completed!"
`;

  fs.writeFileSync(path.join(process.cwd(), 'deploy.sh'), deployScript);
  
  // Make deploy script executable
  try {
    execSync('chmod +x deploy.sh');
  } catch (error) {
    // Ignore chmod errors on Windows
  }
  
  log('✅ Deployment scripts created', 'green');
}

async function main() {
  try {
    log('Starting EktaLang Platform Build Process...', 'bright');
    
    // Build frontend
    await buildFrontend();
    
    // Build backend
    await buildBackend();
    
    // Seed database
    await seedDatabase();
    
    // Create production configuration
    await createProductionConfig();
    
    // Create Docker files
    await createDockerFiles();
    
    // Create deployment scripts
    await createDeploymentScripts();
    
    log('\n🎉 Build completed successfully!', 'green');
    log('\n📋 Next Steps:', 'bright');
    log('1. Configure environment variables in backend/.env.production', 'yellow');
    log('2. Set up social login credentials', 'yellow');
    log('3. Run: npm run start:prod (for production)', 'yellow');
    log('4. Or use Docker: docker-compose up -d', 'yellow');
    log('5. Access your platform at http://localhost:3000', 'yellow');
    
  } catch (error) {
    log(`\n❌ Build failed: ${error.message}`, 'red');
    process.exit(1);
  }
}

// Run build process
if (require.main === module) {
  main();
}

module.exports = {
  buildFrontend,
  buildBackend,
  seedDatabase,
  createProductionConfig,
  createDockerFiles,
  createDeploymentScripts
};
