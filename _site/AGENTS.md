# AGENTS.md

A simple, open format for guiding coding agents in this repository.

## Project Overview

This is a Jekyll-based blog focused on AI coding tips and tricks, hosted at `ai.gnazar.io`. The site contains practical examples, AGENTS.md templates, and codebase patterns for effective AI-assisted development.

## Tech Stack

- **Jekyll** - Static site generator
- **Minimal Mistakes** - Theme framework
- **Rouge** - Syntax highlighting
- **Lunr.js** - Client-side search
- **Utterances** - GitHub-based comments
- **SCSS** - Custom styling with green color scheme

## Code Conventions

### File Organization
- Posts in `_posts/` with format `YYYY-MM-DD-title.md`
- Drafts in `_drafts/`
- Custom styles in `_sass/custom.scss`
- Static assets in `assets/`

### Markdown Style
- Use ATX-style headers (`#`, `##`, etc.)
- Code blocks with language specification
- Links with descriptive text
- Lists with consistent indentation

### Front Matter
All posts should include:
```yaml
---
layout: single
title: "Post Title"
date: 2025-01-09
tags: [tag1, tag2]
categories: [category]
---
```

## Build Commands

### Local Development
```bash
# Install dependencies
bundle install

# Start local server
bundle exec jekyll serve

# Build for production
bundle exec jekyll build
```

### Testing
```bash
# Check for build errors
bundle exec jekyll doctor

# Validate links (if jekyll-linkcheck is installed)
bundle exec jekyll build --future --drafts
```

## AI-Specific Instructions

### When Writing Blog Posts
1. Include practical code examples
2. Use proper syntax highlighting for Python, TypeScript, Rust, Go
3. Add relevant tags and categories
4. Include table of contents for longer posts
5. Add reading time estimates

### When Modifying Code
1. Follow existing SCSS patterns
2. Maintain green color scheme consistency
3. Test both light and dark modes
4. Ensure responsive design
5. Validate HTML/CSS

### When Creating Examples
1. Use realistic code scenarios
2. Include error handling where appropriate
3. Add comments explaining AI-specific patterns
4. Test code snippets for correctness
5. Include expected outputs

## Common Patterns

### Blog Post Structure
```markdown
---
layout: single
title: "Descriptive Title"
date: 2025-01-09
tags: [ai, coding, python]
categories: [tips]
---

## Introduction
Brief overview of the topic

## Problem Statement
What issue are we solving?

## Solution
Step-by-step approach with code examples

## Key Takeaways
Bullet points of main lessons

## Resources
Links to further reading
```

### Code Example Format
```python
# Always specify language
def example_function():
    """Clear docstring explaining purpose"""
    # Include comments for complex logic
    result = some_operation()
    return result
```

## Tools & Commands

### Git Workflow
```bash
# Create feature branch
git checkout -b feature/new-post

# Commit changes
git add .
git commit -m "Add new blog post about topic"

# Push and create PR
git push origin feature/new-post
```

### Jekyll Commands
```bash
# Clean build cache
bundle exec jekyll clean

# Watch for changes
bundle exec jekyll serve --watch

# Build with future posts
bundle exec jekyll build --future
```

## Search Optimization

### Post Metadata
- Include relevant tags
- Use descriptive titles
- Add excerpt for search results
- Include keywords in content

### SEO Best Practices
- Use semantic HTML structure
- Include alt text for images
- Add meta descriptions
- Use proper heading hierarchy

## Comment System

### Utterances Configuration
- Comments stored as GitHub issues
- Theme matches site mode
- Issue term: pathname
- Repository: gnazar/ai-coding-notes

### Comment Guidelines
- Be constructive and helpful
- Include code examples when relevant
- Use proper formatting
- Stay on topic

## Deployment

### GitHub Pages
- Automatic deployment on push to main
- Custom domain: ai.gnazar.io
- SSL enabled
- CDN through GitHub

### Build Process
1. Push to main branch
2. GitHub Actions builds site
3. Deploy to GitHub Pages
4. DNS updates propagate

## Troubleshooting

### Common Issues
- **Build fails**: Check YAML syntax in front matter
- **Styles not loading**: Verify SCSS compilation
- **Search not working**: Ensure Lunr.js index is generated
- **Comments missing**: Check Utterances configuration

### Debug Commands
```bash
# Check Jekyll version
bundle exec jekyll --version

# Validate configuration
bundle exec jekyll doctor

# Verbose output
bundle exec jekyll serve --verbose
```