# AI Coding Notes

A Jekyll-based blog focused on AI coding tips and tricks, hosted at [ai.gnazar.io](https://ai.gnazar.io).

## Features

- 🎨 **Modern Design**: Green-themed technical aesthetic with dark mode support
- 🔍 **Search**: Client-side search with Lunr.js (privacy-focused)
- 💬 **Comments**: GitHub-based comments via Utterances
- 📝 **Table of Contents**: Auto-generated TOC for longer posts
- 🏷️ **Tags & Categories**: Organized content structure
- 📱 **Responsive**: Mobile-friendly design
- ⚡ **Fast**: Static site generation with Jekyll

## Quick Start

### Prerequisites

- Ruby 3.1+
- Bundler

### Local Development

```bash
# Clone the repository
git clone https://github.com/gnazar/ai-coding-notes.git
cd ai-coding-notes

# Install dependencies
bundle install

# Start local server
bundle exec jekyll serve --watch

# Open http://localhost:4000
```

### Build for Production

```bash
bundle exec jekyll build
```

## Content Structure

- **Posts**: `_posts/` - Blog posts with front matter
- **Pages**: `pages/` - Static pages like About
- **AGENTS.md**: Template for AI coding agents
- **Assets**: `assets/` - CSS, JS, and images

## Customization

### Color Scheme

Edit `_sass/custom.scss` to modify the green color theme:

```scss
:root {
  --primary-color: #2ecc71;
  --primary-color-bright: #27ae60;
  --primary-color-dark: #229954;
  --accent-color: #16a085;
}
```

### Site Configuration

Update `_config.yml` for:

- Site title and description
- Author information
- Social links
- Comment settings

## Features Implementation

### Search

- **Technology**: Lunr.js client-side search
- **Index**: Generated at build time from `search.json`
- **Trigger**: Cmd/Ctrl+K keyboard shortcut
- **Privacy**: No third-party tracking

### Comments

- **Provider**: Utterances
- **Storage**: GitHub Issues
- **Theme**: Matches site light/dark mode
- **Configuration**: `.github/workflows/deploy.yml`

### Table of Contents

- **Auto-generation**: From post headings
- **Configurable**: Heading levels in `_config.yml`
- **Smooth scrolling**: Click navigation
- **Active highlighting**: Current section tracking

## Deployment

### GitHub Pages

This site is automatically deployed via GitHub Actions:

1. Push to `main` branch
2. Actions builds and deploys to GitHub Pages
3. Available at `ai.gnazar.io`

### Custom Domain

Configure DNS for `ai.gnazar.io` in GitHub repository settings:

```
CNAME record: ai.gnazar.io -> pages.github.com
```

## Contributing

1. Fork the repository
2. Create feature branch
3. Add your post with proper front matter
4. Commit and push
5. Create Pull Request

### Post Front Matter

```yaml
---
layout: single
title: "Your Post Title"
date: 2025-01-09
tags: [tag1, tag2]
categories: [category]
---
```

## License

MIT License - feel free to use and adapt for your own projects.

## Resources

- [Jekyll Documentation](https://jekyllrb.com/docs/)
- [Minimal Mistakes Theme](https://mmistakes.github.io/minimal-mistakes/)
- [AGENTS.md Specification](https://agents.md/)
- [Lunr.js Search](https://lunrjs.com/)
- [Utterances Comments](https://utteranc.es/)

---

*Built with ❤️ and AI*