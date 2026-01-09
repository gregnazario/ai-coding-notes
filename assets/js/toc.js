// Table of Contents functionality
(function() {
  'use strict';

  document.addEventListener('DOMContentLoaded', function() {
    initializeTOC();
  });

  function initializeTOC() {
    // Check if TOC is enabled in config
    if (typeof siteConfig !== 'undefined' && !siteConfig.toc.enabled) {
      return;
    }

    // Find the main content area
    const content = document.querySelector('.page__content') || 
                   document.querySelector('.post__content') ||
                   document.querySelector('article');

    if (!content) return;

    // Generate TOC from headings
    const toc = generateTOC(content);
    
    if (toc.items.length > 0) {
      // Insert TOC into the page
      insertTOC(toc);
      
      // Setup smooth scrolling
      setupSmoothScrolling();
      
      // Setup active heading highlighting
      setupActiveHeading();
    }
  }

  function generateTOC(content) {
    const headings = content.querySelectorAll('h1, h2, h3, h4, h5, h6');
    const toc = { items: [] };
    
    // Configuration from site or defaults
    const config = (typeof siteConfig !== 'undefined' && siteConfig.toc) ? siteConfig.toc : {
      h_min: 1,
      h_max: 6
    };

    headings.forEach((heading, index) => {
      const level = parseInt(heading.tagName.substring(1));
      
      // Skip headings outside the configured range
      if (level < config.h_min || level > config.h_max) {
        return;
      }

      // Generate ID if not present
      if (!heading.id) {
        heading.id = `heading-${index}`;
      }

      // Extract text content
      const text = heading.textContent.trim();
      if (!text) return;

      // Create TOC item
      const tocItem = {
        id: heading.id,
        text: text,
        level: level,
        element: heading
      };

      toc.items.push(tocItem);
    });

    return toc;
  }

  function insertTOC(toc) {
    // Create TOC HTML
    const tocHTML = `
      <div class="toc-container">
        <h3 class="toc-title">Table of Contents</h3>
        <nav class="toc" role="navigation">
          <ul class="toc-list">
            ${toc.items.map(item => `
              <li class="toc-item toc-level-${item.level}">
                <a href="#${item.id}" class="toc-link">${item.text}</a>
              </li>
            `).join('')}
          </ul>
        </nav>
      </div>
    `;

    // Find insertion point (after first paragraph or at the beginning)
    const content = document.querySelector('.page__content') || 
                   document.querySelector('.post__content');
    
    const firstParagraph = content.querySelector('p');
    
    if (firstParagraph) {
      firstParagraph.insertAdjacentHTML('afterend', tocHTML);
    } else {
      content.insertAdjacentHTML('afterbegin', tocHTML);
    }

    // Add TOC styles if not already present
    addTOCStyles();
  }

  function setupSmoothScrolling() {
    const tocLinks = document.querySelectorAll('.toc-link');
    
    tocLinks.forEach(link => {
      link.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
          // Smooth scroll to target
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
          
          // Update URL without jumping
          history.pushState(null, null, `#${targetId}`);
        }
      });
    });
  }

  function setupActiveHeading() {
    const tocLinks = document.querySelectorAll('.toc-link');
    const headings = Array.from(document.querySelectorAll('h1, h2, h3, h4, h5, h6'))
      .filter(h => h.id);

    function updateActiveHeading() {
      const scrollPosition = window.scrollY + 100; // Offset for header
      
      // Find the current heading
      let currentHeading = null;
      
      for (let i = headings.length - 1; i >= 0; i--) {
        const heading = headings[i];
        if (heading.offsetTop <= scrollPosition) {
          currentHeading = heading;
          break;
        }
      }

      // Update TOC active states
      tocLinks.forEach(link => {
        const targetId = link.getAttribute('href').substring(1);
        const isActive = currentHeading && currentHeading.id === targetId;
        
        link.classList.toggle('toc-active', isActive);
      });
    }

    // Throttle scroll events
    let scrollTimeout;
    window.addEventListener('scroll', function() {
      if (scrollTimeout) {
        window.cancelAnimationFrame(scrollTimeout);
      }
      scrollTimeout = window.requestAnimationFrame(updateActiveHeading);
    });

    // Initial update
    updateActiveHeading();
  }

  function addTOCStyles() {
    // Check if styles are already added
    if (document.querySelector('#toc-styles')) {
      return;
    }

    const styles = `
      <style id="toc-styles">
        .toc-container {
          background: var(--code-background);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          padding: 1.5rem;
          margin: 2rem 0;
        }
        
        .toc-title {
          margin: 0 0 1rem 0;
          font-size: 1.2rem;
          color: var(--text-color);
          font-weight: 600;
        }
        
        .toc-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        
        .toc-item {
          margin: 0.25rem 0;
        }
        
        .toc-link {
          display: block;
          padding: 0.25rem 0.5rem;
          color: var(--primary-color);
          text-decoration: none;
          border-radius: 4px;
          transition: background-color 0.2s ease;
        }
        
        .toc-link:hover {
          background: var(--primary-color);
          color: white;
        }
        
        .toc-link.toc-active {
          background: var(--primary-color);
          color: white;
          font-weight: 500;
        }
        
        .toc-level-1 { padding-left: 0; }
        .toc-level-2 { padding-left: 1rem; }
        .toc-level-3 { padding-left: 2rem; }
        .toc-level-4 { padding-left: 3rem; }
        .toc-level-5 { padding-left: 4rem; }
        .toc-level-6 { padding-left: 5rem; }
        
        @media screen and (max-width: 600px) {
          .toc-container {
            padding: 1rem;
            margin: 1rem 0;
          }
          
          .toc-level-3 { padding-left: 1.5rem; }
          .toc-level-4 { padding-left: 2rem; }
          .toc-level-5 { padding-left: 2.5rem; }
          .toc-level-6 { padding-left: 3rem; }
        }
      </style>
    `;

    document.head.insertAdjacentHTML('beforeend', styles);
  }
})();