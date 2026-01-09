---
layout: single
title: "Getting Started with AGENTS.md"
date: 2025-01-09
tags: [agents, ai, documentation]
categories: [getting-started]
---

## Introduction

AGENTS.md is an emerging open standard that provides a dedicated space for AI coding agents to understand project-specific context, conventions, and instructions. Think of it as a README specifically designed for AI assistants.

## What is AGENTS.md?

AGENTS.md complements your existing README.md by containing the detailed context that coding agents need but might clutter human-focused documentation. It's adopted by over 60,000 open-source projects and works across multiple AI coding platforms.

## Key Benefits

### 1. Persistent Context
Unlike chat sessions that reset, AGENTS.md provides persistent project knowledge that survives across sessions and different AI tools.

### 2. Standardized Format
The predictable structure makes it easy for AI agents to quickly find relevant information about your project.

### 3. Tool Agnostic
Works with multiple AI coding platforms including GitHub Copilot, Claude, and other AI assistants.

## Essential Sections

### Project Overview
```markdown
## Project Overview
Brief description of what this project does and its purpose.
```

### Tech Stack
```markdown
## Tech Stack
- Framework: React, Vue, etc.
- Language: TypeScript, Python, etc.
- Testing: Jest, Pytest, etc.
- Build tools: Webpack, Vite, etc.
```

### Code Conventions
```markdown
## Code Conventions
- Use TypeScript strict mode
- Single quotes, no semicolons
- Functional patterns preferred
- Component naming: PascalCase
```

### Build Commands
```markdown
## Build Commands
# Development
npm run dev

# Testing
npm test

# Production build
npm run build
```

## Best Practices

### 1. Be Specific
Instead of "use good variable names," specify "use camelCase for variables, PascalCase for components."

### 2. Include Examples
Show, don't just tell. Include code examples of preferred patterns.

### 3. Update Regularly
Keep AGENTS.md in sync with your project's evolution.

### 4. Focus on AI-Needs
Include information that helps AI agents understand your project better than a human README would.

## Common Patterns

### Testing Guidelines
```markdown
## Testing
- Unit tests with Jest
- Integration tests with Cypress
- Coverage minimum: 80%
- Test file naming: *.test.ts
```

### Git Workflow
```markdown
## Git Workflow
- Feature branches: feature/description
- Commit format: type(scope): description
- PR templates required
- Automated checks on push
```

### Code Style
```markdown
## Code Style
- ESLint configuration: .eslintrc.js
- Prettier for formatting
- Pre-commit hooks with Husky
- VS Code settings in .vscode/
```

## Integration with AI Tools

Most AI coding tools automatically detect and use AGENTS.md files. When you update your AGENTS.md, the changes take effect in your next AI session.

## Example Template

Here's a minimal template to get started:

```markdown
# AGENTS.md

## Project Overview
[Your project description]

## Tech Stack
[List your technologies]

## Code Conventions
[Your coding standards]

## Build Commands
[Your development commands]
```

## Key Takeaways

- AGENTS.md provides persistent context for AI coding agents
- Use it for project-specific information that helps AI assistants
- Keep it updated as your project evolves
- Focus on conventions and patterns that guide AI behavior
- Complement, don't replace, your existing README.md

## Resources

- [Official AGENTS.md specification](https://agents.md/)
- [GitHub's guide to AGENTS.md](https://github.blog/ai-and-ml/github-copilot/how-to-write-a-great-agents-md/)
- [Community examples](https://github.com/search?q=path:AGENTS.md+NOT+is:fork)

Start by creating a simple AGENTS.md file in your project root and expand it as you discover what information helps your AI coding assistant work more effectively.