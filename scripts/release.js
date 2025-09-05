#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const version = process.argv[2];
if (!version) {
  console.error('Please provide a version number (e.g., 1.0.0)');
  process.exit(1);
}

console.log(`🚀 Creating release v${version}...`);

try {
  // Update package.json versions
  const frontendPackageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  const backendPackageJson = JSON.parse(fs.readFileSync('backend/package.json', 'utf8'));
  
  frontendPackageJson.version = version;
  backendPackageJson.version = version;
  
  fs.writeFileSync('package.json', JSON.stringify(frontendPackageJson, null, 2));
  fs.writeFileSync('backend/package.json', JSON.stringify(backendPackageJson, null, 2));
  
  console.log('✅ Updated package.json versions');
  
  // Update CHANGELOG.md
  const changelogPath = 'CHANGELOG.md';
  const changelog = fs.readFileSync(changelogPath, 'utf8');
  const today = new Date().toISOString().split('T')[0];
  
  const newChangelog = changelog.replace(
    '## [Unreleased]',
    `## [Unreleased]\n\n## [${version}] - ${today}`
  );
  
  fs.writeFileSync(changelogPath, newChangelog);
  console.log('✅ Updated CHANGELOG.md');
  
  // Git operations
  execSync('git add .', { stdio: 'inherit' });
  execSync(`git commit -m "chore: release v${version}"`, { stdio: 'inherit' });
  execSync(`git tag -a v${version} -m "Release version ${version}"`, { stdio: 'inherit' });
  
  console.log(`✅ Created git tag v${version}`);
  console.log(`🎉 Release v${version} created successfully!`);
  console.log('\nNext steps:');
  console.log(`1. git push origin main`);
  console.log(`2. git push origin v${version}`);
  console.log('3. Create GitHub release with tag');
  
} catch (error) {
  console.error('❌ Release failed:', error.message);
  process.exit(1);
}
