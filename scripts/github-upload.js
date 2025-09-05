#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 EktaLang GitHub Upload Script');
console.log('================================\n');

const GITHUB_REPO = 'https://github.com/laravelgpt/EktaLang.git';
const BRANCH = 'EktaLang-v1.0';
const TAG = 'v1.0';
const VERSION = '1.0.0';

function execCommand(command, cwd = process.cwd()) {
  try {
    console.log(`Executing: ${command}`);
    execSync(command, { 
      cwd, 
      stdio: 'inherit'
    });
    return true;
  } catch (error) {
    console.error(`Error executing command: ${command}`);
    console.error(error.message);
    return false;
  }
}

function checkGitStatus() {
  try {
    const status = execSync('git status --porcelain', { encoding: 'utf8' });
    if (status.trim()) {
      console.log('📝 Uncommitted changes found:');
      console.log(status);
      return false;
    }
    return true;
  } catch (error) {
    console.error('Error checking git status:', error.message);
    return false;
  }
}

async function main() {
  try {
    console.log('🔍 Checking git status...');
    if (!checkGitStatus()) {
      console.log('❌ Please commit all changes before uploading to GitHub');
      process.exit(1);
    }

    console.log('✅ Git status clean\n');

    // Check if remote exists
    console.log('🔍 Checking remote repository...');
    try {
      execSync('git remote get-url origin', { stdio: 'pipe' });
      console.log('✅ Remote origin exists');
    } catch (error) {
      console.log('➕ Adding remote origin...');
      if (!execCommand(`git remote add origin ${GITHUB_REPO}`)) {
        console.log('⚠️  Remote might already exist, continuing...');
      }
    }

    // Create and switch to branch
    console.log(`\n🌿 Creating branch: ${BRANCH}`);
    if (!execCommand(`git checkout -b ${BRANCH}`)) {
      console.log('⚠️  Branch might already exist, switching...');
      execCommand(`git checkout ${BRANCH}`);
    }

    // Add all files
    console.log('\n📁 Adding all files...');
    execCommand('git add .');

    // Commit changes
    console.log('\n💾 Committing changes...');
    const commitMessage = `feat: EktaLang Learning Platform v${VERSION} - Complete W3Schools-style interactive learning platform with real authentication, multi-backend transpilation, and production-ready deployment`;
    execCommand(`git commit -m "${commitMessage}"`);

    // Push branch
    console.log(`\n🚀 Pushing branch: ${BRANCH}`);
    execCommand(`git push -u origin ${BRANCH}`);

    // Create and push tag
    console.log(`\n🏷️  Creating tag: ${TAG}`);
    execCommand(`git tag -a ${TAG} -m "EktaLang Learning Platform v${VERSION} - Complete learning platform with real authentication and production deployment"`);
    execCommand(`git push origin ${TAG}`);

    // Switch back to main
    console.log('\n🔄 Switching back to main branch...');
    execCommand('git checkout main');

    // Merge branch to main
    console.log(`\n🔀 Merging ${BRANCH} to main...`);
    execCommand(`git merge ${BRANCH}`);

    // Push main
    console.log('\n🚀 Pushing main branch...');
    execCommand('git push origin main');

    console.log('\n🎉 GitHub upload completed successfully!');
    console.log('\n📋 Summary:');
    console.log(`✅ Repository: ${GITHUB_REPO}`);
    console.log(`✅ Branch: ${BRANCH}`);
    console.log(`✅ Tag: ${TAG}`);
    console.log(`✅ Version: ${VERSION}`);
    console.log('\n🔗 Next steps:');
    console.log('1. Go to GitHub repository');
    console.log('2. Create a release with the v1.0 tag');
    console.log('3. Use the release template from .github/RELEASE_TEMPLATE.md');
    console.log('4. Add release notes and description');
    console.log('5. Publish the release');

  } catch (error) {
    console.error('❌ GitHub upload failed:', error.message);
    process.exit(1);
  }
}

// Run the script
if (require.main === module) {
  main();
}

module.exports = { main };
