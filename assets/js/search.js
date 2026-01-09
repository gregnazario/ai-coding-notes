// Lunr.js search functionality for AI Coding Notes
(function() {
  'use strict';

  // Initialize search when DOM is ready
  document.addEventListener('DOMContentLoaded', function() {
    initializeSearch();
  });

  function initializeSearch() {
    // Create search modal
    createSearchModal();
    
    // Load search index
    loadSearchIndex();
    
    // Setup keyboard shortcuts
    setupKeyboardShortcuts();
  }

  function createSearchModal() {
    // Create modal HTML
    const modalHTML = `
      <div id="search-modal" class="search-modal" style="display: none;">
        <div class="search-modal-content">
          <div class="search-modal-header">
            <input type="text" id="search-input" placeholder="Search posts..." autocomplete="off">
            <button id="search-close" class="search-close">&times;</button>
          </div>
          <div id="search-results" class="search-results"></div>
        </div>
      </div>
    `;

    // Add modal to page
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    // Get elements
    const modal = document.getElementById('search-modal');
    const input = document.getElementById('search-input');
    const closeBtn = document.getElementById('search-close');
    const results = document.getElementById('search-results');

    // Event listeners
    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', function(e) {
      if (e.target === modal) {
        closeModal();
      }
    });

    input.addEventListener('input', debounce(performSearch, 300));
    input.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        closeModal();
      }
    });
  }

  function loadSearchIndex() {
    // Load search data
    fetch('/search.json')
      .then(response => response.json())
      .then(data => {
        window.searchData = data;
        window.searchIndex = lunr(function() {
          this.ref('url');
          this.field('title', { boost: 10 });
          this.field('content', { boost: 5 });
          this.field('tags', { boost: 8 });

          data.forEach(function(doc) {
            this.add(doc);
          }, this);
        });
      })
      .catch(error => {
        console.error('Error loading search index:', error);
      });
  }

  function performSearch() {
    const query = document.getElementById('search-input').value.trim();
    const resultsContainer = document.getElementById('search-results');

    if (!query || !window.searchIndex) {
      resultsContainer.innerHTML = '';
      return;
    }

    try {
      const results = window.searchIndex.search(query);
      displayResults(results, query);
    } catch (error) {
      console.error('Search error:', error);
      resultsContainer.innerHTML = '<p class="search-error">Search error occurred</p>';
    }
  }

  function displayResults(results, query) {
    const resultsContainer = document.getElementById('search-results');

    if (results.length === 0) {
      resultsContainer.innerHTML = '<p class="search-no-results">No results found</p>';
      return;
    }

    const resultsHTML = results.map(function(result) {
      const doc = window.searchData.find(d => d.url === result.ref);
      if (!doc) return '';

      const snippet = createSnippet(doc.content, query);
      const tags = doc.tags.map(tag => `<span class="search-tag">${tag}</span>`).join('');

      return `
        <div class="search-result">
          <h3><a href="${doc.url}">${highlight(doc.title, query)}</a></h3>
          <p class="search-snippet">${snippet}</p>
          <div class="search-meta">
            <span class="search-date">${doc.date}</span>
            ${tags ? `<div class="search-tags">${tags}</div>` : ''}
          </div>
        </div>
      `;
    }).join('');

    resultsContainer.innerHTML = resultsHTML;
  }

  function createSnippet(content, query, maxLength = 200) {
    const queryLower = query.toLowerCase();
    const contentLower = content.toLowerCase();
    const index = contentLower.indexOf(queryLower);

    if (index === -1) {
      return content.substring(0, maxLength) + '...';
    }

    const start = Math.max(0, index - 50);
    const end = Math.min(content.length, index + query.length + 50);
    let snippet = content.substring(start, end);

    if (start > 0) snippet = '...' + snippet;
    if (end < content.length) snippet = snippet + '...';

    return highlight(snippet, query);
  }

  function highlight(text, query) {
    const regex = new RegExp(`(${escapeRegExp(query)})`, 'gi');
    return text.replace(regex, '<mark>$1</mark>');
  }

  function escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function setupKeyboardShortcuts() {
    document.addEventListener('keydown', function(e) {
      // Cmd/Ctrl + K to open search
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        openSearchModal();
      }
    });
  }

  function openSearchModal() {
    const modal = document.getElementById('search-modal');
    const input = document.getElementById('search-input');
    
    modal.style.display = 'block';
    input.value = '';
    input.focus();
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    const modal = document.getElementById('search-modal');
    modal.style.display = 'none';
    document.body.style.overflow = '';
  }

  // Utility function for debouncing
  function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = function() {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  // Add search toggle button to navigation
  function addSearchToggle() {
    const nav = document.querySelector('.greedy-nav .links');
    if (nav) {
      const searchToggle = document.createElement('button');
      searchToggle.className = 'search__toggle';
      searchToggle.innerHTML = '<i class="fas fa-search"></i>';
      searchToggle.addEventListener('click', openSearchModal);
      nav.appendChild(searchToggle);
    }
  }

  // Initialize search toggle when navigation is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addSearchToggle);
  } else {
    addSearchToggle();
  }
})();