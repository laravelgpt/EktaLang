# Contributing to EktaLang Learning Platform

Thank you for your interest in contributing to the EktaLang Learning Platform! This document provides guidelines and information for contributors.

## 🤝 How to Contribute

### Reporting Bugs
- Check existing issues first
- Use the bug report template
- Include detailed reproduction steps
- Add screenshots if applicable
- Specify your environment (OS, browser, Node.js version)

### Suggesting Features
- Check existing feature requests
- Use the feature request template
- Describe the feature in detail
- Explain the use case and benefits
- Consider implementation complexity

### Code Contributions
- Fork the repository
- Create a feature branch
- Follow coding standards
- Add tests for new features
- Update documentation
- Submit a pull request

## 🛠️ Development Setup

### Prerequisites
- Node.js 18+
- MongoDB 6.0+
- Git
- Code editor (VS Code recommended)

### Setup Steps
1. **Fork and clone the repository**
```bash
git clone https://github.com/your-username/EktaLang.git
cd EktaLang
```

2. **Install dependencies**
```bash
npm install
cd backend && npm install && cd ..
```

3. **Environment setup**
```bash
cp backend/.env.example backend/.env
# Edit backend/.env with your configuration
```

4. **Database setup**
```bash
# Start MongoDB
cd backend && npm run seed && cd ..
```

5. **Start development**
```bash
npm run dev:full
```

## 📝 Coding Standards

### TypeScript/JavaScript
- Use TypeScript for type safety
- Follow ESLint configuration
- Use Prettier for formatting
- Write meaningful variable names
- Add JSDoc comments for functions

### React/Next.js
- Use functional components with hooks
- Follow Next.js best practices
- Use proper TypeScript types
- Implement proper error boundaries
- Use React.memo for performance

### CSS/Styling
- Use Tailwind CSS classes
- Follow mobile-first approach
- Use CSS variables for theming
- Implement responsive design
- Follow accessibility guidelines

### Backend/API
- Use Express.js best practices
- Implement proper error handling
- Use middleware for common tasks
- Validate all inputs
- Use proper HTTP status codes

## 🧪 Testing

### Running Tests
```bash
# Backend tests
cd backend && npm test

# Frontend tests (if configured)
npm test
```

### Writing Tests
- Write unit tests for functions
- Write integration tests for APIs
- Test error cases and edge cases
- Use descriptive test names
- Mock external dependencies

## 📚 Documentation

### Code Documentation
- Add JSDoc comments for functions
- Document complex algorithms
- Explain business logic
- Update README for new features
- Keep CHANGELOG updated

### API Documentation
- Document all endpoints
- Include request/response examples
- Specify authentication requirements
- Document error responses
- Keep API docs up to date

## 🔄 Pull Request Process

### Before Submitting
- [ ] Code follows style guidelines
- [ ] Tests pass locally
- [ ] Documentation updated
- [ ] No console.log statements
- [ ] No sensitive data exposed

### PR Description
- Describe what changes were made
- Explain why changes were needed
- Reference related issues
- Include screenshots if UI changes
- List any breaking changes

### Review Process
- Maintainers will review your PR
- Address feedback promptly
- Keep PR focused and small
- Respond to comments
- Update PR as needed

## 🏷️ Commit Messages

### Format
```
type(scope): description

[optional body]

[optional footer]
```

### Types
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Maintenance tasks

### Examples
```
feat(auth): add social login support
fix(playground): resolve code execution error
docs(readme): update installation instructions
style(ui): improve button hover effects
refactor(api): simplify user registration logic
test(auth): add login validation tests
chore(deps): update dependencies
```

## 🐛 Bug Reports

### Template
```markdown
**Bug Description**
A clear description of the bug.

**Steps to Reproduce**
1. Go to '...'
2. Click on '....'
3. Scroll down to '....'
4. See error

**Expected Behavior**
What you expected to happen.

**Actual Behavior**
What actually happened.

**Screenshots**
If applicable, add screenshots.

**Environment**
- OS: [e.g. Windows 10]
- Browser: [e.g. Chrome 91]
- Node.js: [e.g. 18.0.0]
- MongoDB: [e.g. 6.0.0]

**Additional Context**
Any other context about the problem.
```

## 💡 Feature Requests

### Template
```markdown
**Feature Description**
A clear description of the feature.

**Use Case**
Why is this feature needed?

**Proposed Solution**
How should this feature work?

**Alternatives**
Any alternative solutions considered.

**Additional Context**
Any other context about the feature.
```

## 🏗️ Architecture

### Frontend Structure
```
app/
├── auth/           # Authentication pages
├── learn/          # Learning platform
├── playground/     # Code playground
├── docs/           # Documentation
└── admin/          # Admin dashboard

components/
├── ui/             # Reusable UI components
├── AuthProvider.tsx
├── EnhancedLayout.tsx
└── ThemeProvider.tsx
```

### Backend Structure
```
backend/
├── models/         # Database models
├── routes/         # API routes
├── middleware/     # Express middleware
├── seeders/        # Database seeders
└── server.js       # Main server file
```

## 🔒 Security

### Security Guidelines
- Never commit sensitive data
- Use environment variables for secrets
- Validate all user inputs
- Implement proper authentication
- Use HTTPS in production
- Keep dependencies updated

### Reporting Security Issues
- Email security issues to: security@example.com
- Do not create public issues for security problems
- Include detailed reproduction steps
- Wait for confirmation before disclosure

## 📞 Getting Help

### Resources
- **Documentation**: Check README.md and code comments
- **Issues**: Search existing GitHub issues
- **Discussions**: Use GitHub Discussions for questions
- **Email**: Contact maintainers directly

### Community Guidelines
- Be respectful and inclusive
- Help others learn and grow
- Follow the code of conduct
- Provide constructive feedback
- Share knowledge and experience

## 🎯 Development Priorities

### High Priority
- Bug fixes and security updates
- Performance improvements
- Accessibility enhancements
- Documentation updates

### Medium Priority
- New features and enhancements
- UI/UX improvements
- Test coverage improvements
- Code refactoring

### Low Priority
- Nice-to-have features
- Experimental features
- Code style improvements
- Documentation polish

## 📋 Checklist for Contributors

### Before Contributing
- [ ] Read this contributing guide
- [ ] Check existing issues and PRs
- [ ] Set up development environment
- [ ] Understand the codebase structure

### During Development
- [ ] Follow coding standards
- [ ] Write meaningful commit messages
- [ ] Add tests for new features
- [ ] Update documentation
- [ ] Test on multiple browsers/devices

### Before Submitting
- [ ] Run all tests
- [ ] Check for linting errors
- [ ] Update CHANGELOG.md
- [ ] Write clear PR description
- [ ] Request review from maintainers

## 🙏 Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes
- Project documentation
- GitHub contributors page

## 📄 License

By contributing to this project, you agree that your contributions will be licensed under the MIT License.

---

**Thank you for contributing to EktaLang Learning Platform!**

**Developed with ❤️ by Md Shamim Hossain**
