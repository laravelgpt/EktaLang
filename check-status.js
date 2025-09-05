// Quick status check for EktaLang Platform
const http = require('http');

console.log('🚀 EktaLang Platform Status Check\n');

// Check Frontend (Next.js)
const frontendCheck = () => {
  return new Promise((resolve) => {
    const req = http.get('http://localhost:3000', (res) => {
      console.log('✅ Frontend (Next.js): Running on http://localhost:3000');
      console.log(`   Status: ${res.statusCode}`);
      resolve(true);
    });
    
    req.on('error', (err) => {
      console.log('❌ Frontend (Next.js): Not running');
      console.log(`   Error: ${err.message}`);
      resolve(false);
    });
    
    req.setTimeout(3000, () => {
      console.log('⏰ Frontend (Next.js): Timeout');
      resolve(false);
    });
  });
};

// Check Backend (Express.js)
const backendCheck = () => {
  return new Promise((resolve) => {
    const req = http.get('http://localhost:3001/api/health', (res) => {
      console.log('✅ Backend (Express.js): Running on http://localhost:3001');
      console.log(`   Status: ${res.statusCode}`);
      resolve(true);
    });
    
    req.on('error', (err) => {
      console.log('❌ Backend (Express.js): Not running');
      console.log(`   Error: ${err.message}`);
      resolve(false);
    });
    
    req.setTimeout(3000, () => {
      console.log('⏰ Backend (Express.js): Timeout');
      resolve(false);
    });
  });
};

// Run checks
async function checkStatus() {
  const frontendStatus = await frontendCheck();
  const backendStatus = await backendCheck();
  
  console.log('\n📊 Summary:');
  if (frontendStatus && backendStatus) {
    console.log('🎉 All services are running successfully!');
    console.log('\n🌐 Access your platform at:');
    console.log('   Frontend: http://localhost:3000');
    console.log('   Backend API: http://localhost:3001');
    console.log('\n✨ Features available:');
    console.log('   • Enhanced Layout with Sidebar & Footer');
    console.log('   • Multi-Role Authentication (Student/Teacher/Admin)');
    console.log('   • Real Code Transpiler (No Demo Mode)');
    console.log('   • Responsive Design (Mobile/Tablet/Desktop)');
    console.log('   • Smooth Animations with Framer Motion');
    console.log('   • Dark/Light Theme Toggle');
    console.log('\n👨‍💻 Developed by: Md Shamim Hossain');
  } else {
    console.log('⚠️  Some services are not running properly.');
    console.log('   Please check the server logs for more details.');
  }
}

checkStatus();
