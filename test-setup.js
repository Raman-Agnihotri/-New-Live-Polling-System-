const fs = require('fs');
const path = require('path');

console.log('🧪 Testing Live Polling System Setup...\n');

// Check if required files exist
const requiredFiles = [
  'package.json',
  'server/index.js',
  'client/package.json',
  'client/src/App.js',
  'client/tailwind.config.js',
  'README.md'
];

console.log('📁 Checking required files:');
requiredFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`✅ ${file}`);
  } else {
    console.log(`❌ ${file} - MISSING`);
  }
});

// Check package.json scripts
try {
  const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  console.log('\n📦 Checking package.json scripts:');
  
  const requiredScripts = ['dev', 'server', 'client', 'build', 'install-all'];
  requiredScripts.forEach(script => {
    if (packageJson.scripts && packageJson.scripts[script]) {
      console.log(`✅ ${script} script found`);
    } else {
      console.log(`❌ ${script} script missing`);
    }
  });
  
  console.log('\n📦 Checking dependencies:');
  const requiredDeps = ['express', 'socket.io', 'cors'];
  requiredDeps.forEach(dep => {
    if (packageJson.dependencies && packageJson.dependencies[dep]) {
      console.log(`✅ ${dep} dependency found`);
    } else {
      console.log(`❌ ${dep} dependency missing`);
    }
  });
  
} catch (error) {
  console.log('❌ Error reading package.json:', error.message);
}

// Check client package.json
try {
  const clientPackageJson = JSON.parse(fs.readFileSync('client/package.json', 'utf8'));
  console.log('\n📦 Checking client dependencies:');
  
  const requiredClientDeps = ['react', 'socket.io-client', 'react-router-dom'];
  requiredClientDeps.forEach(dep => {
    if (clientPackageJson.dependencies && clientPackageJson.dependencies[dep]) {
      console.log(`✅ ${dep} client dependency found`);
    } else {
      console.log(`❌ ${dep} client dependency missing`);
    }
  });
  
} catch (error) {
  console.log('❌ Error reading client/package.json:', error.message);
}

console.log('\n🎯 Setup Test Complete!');
console.log('\nTo start the application:');
console.log('1. Run: npm run install-all');
console.log('2. Run: npm run dev');
console.log('\nOr use the deployment script:');
console.log('- Linux/Mac: ./deploy.sh');
console.log('- Windows: deploy.bat');

