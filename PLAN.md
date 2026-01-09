# Plan for GitHub Pages Blog (ai.gnazar.io)

## Technology Stack
- **Jekyll** - Static site generator with GitHub Pages support
- **Theme**: Minimal Mistakes (modern, feature-rich, customizable, supports dark mode)
- **Code Highlighting**: Rouge (Jekyll default) + custom syntax themes
- **Search**: Lunr.js (client-side search, privacy-focused)
- **Comments**: Utterances (GitHub-based, no database needed)

## Project Structure
```
ai-coding-notes/
├── _config.yml              # Jekyll configuration
├── _posts/                  # Blog posts (YYYY-MM-DD-title.md)
├── _drafts/                 # Draft posts
├── _includes/               # Custom includes
├── _layouts/                # Custom layouts
├── _sass/                   # Custom SCSS (green color scheme)
├── assets/
│   ├── css/                 # Custom styles
│   ├── js/                  # Search scripts
│   └── images/              # Blog images
├── pages/                   # Static pages (About, etc.)
├── AGENTS.md                # AI coding agent template
└── .github/
    └── workflows/           # GitHub Actions (if needed)
```

## Key Features Implementation

### 1. Design & Theme
- Minimal Mistakes theme with custom green color scheme
- Dark mode toggle (built-in to theme)
- Modern, clean technical aesthetic
- Responsive design for mobile

### 2. Content Organization
- Posts organized chronologically (standard Jekyll)
- Tags for categorization (agents, patterns, tools, etc.)
- Topics page showing different categories
- Featured posts on homepage

### 3. Code Highlighting
- Rouge syntax highlighter with custom theme
- Support for Python, TypeScript, Rust, Go
- Dark/light mode aware code blocks
- Line numbers and copy functionality

### 4. Search Functionality
- Lunr.js client-side search
- Search index generated at build time
- Keyboard shortcut (Cmd/Ctrl+K)
- Modal search interface

### 5. Table of Contents
- Auto-generated TOC for posts
- Sticky sidebar navigation
- Smooth scrolling to sections

### 6. Comments
- Utterances integration (GitHub Issues-based)
- Configurable per post
- Supports Markdown in comments

### 7. Initial Content Structure
- Homepage with featured posts
- About page
- Blog posts organized by date
- Tags page
- AGENTS.md template page

## AGENTS.md Template Structure
```markdown
# AGENTS.md
## Project Overview
## Tech Stack
## Code Conventions
## Build Commands
## Testing
## AI-Specific Instructions
## Common Patterns
## Tools & Commands
```

## Placeholder Blog Posts
1. "Getting Started with AGENTS.md"
2. "Effective Prompts for Python Codebases"
3. "TypeScript Patterns for AI Coding"
4. "Rust Memory Safety Tips"
5. "Go Concurrency Patterns"

## GitHub Pages Setup
1. Configure `_config.yml` with site settings
2. Add GitHub Actions workflow (if needed)
3. DNS configuration for `ai.gnazar.io` (you'll handle)
4. Enable GitHub Pages in repo settings

## Customization Points
- Green color scheme variables in SCSS
- Custom header/footer with branding
- Post metadata (author, reading time, tags)
- SEO optimization (meta tags, Open Graph)

## Implementation Steps
1. Initialize Jekyll site with Minimal Mistakes theme
2. Configure _config.yml with site settings
3. Create directory structure
4. Set up custom SCSS for green color scheme
5. Create AGENTS.md template
6. Add placeholder blog posts
7. Implement search functionality
8. Configure comments system
9. Add table of contents
10. Test and deploy to GitHub Pages