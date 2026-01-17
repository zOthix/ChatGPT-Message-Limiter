// ChatGPT Message Limiter - Content Script
// Monitors and limits messages to the last N

(function() {
  'use strict';

  let messageLimit = 50; // Default value
  let observer = null;
  let isProcessing = false;

  // Load settings from storage
  async function loadSettings() {
    try {
      const result = await chrome.storage.sync.get(['messageLimit']);
      if (result.messageLimit !== undefined) {
        messageLimit = parseInt(result.messageLimit, 10) || 50;
      }
    } catch (error) {
      console.error('Error loading settings:', error);
    }
  }

  // Listen for settings changes
  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName === 'sync' && changes.messageLimit) {
      messageLimit = parseInt(changes.messageLimit.newValue, 10) || 50;
      trimMessages();
    }
  });

  // Find all article elements (messages) in ChatGPT
  function findMessageElements() {
    try {
      // Get all article elements and filter out any that might not be messages
      const articles = document.querySelectorAll('article');
      return Array.from(articles).filter(article => {
        // Basic validation: ensure it's actually a message element
        // Messages typically have some content or specific structure
        return article.isConnected && article.offsetHeight > 0;
      });
    } catch (error) {
      // Return empty array if query fails
      return [];
    }
  }

  // Trim messages to keep only the last N
  function trimMessages() {
    if (isProcessing) return;
    isProcessing = true;

    try {
      const messages = findMessageElements();
      
      if (messages.length > messageLimit) {
        const toRemove = messages.length - messageLimit;
        
        // Remove oldest messages (article elements)
        // We remove from the beginning of the array, keeping the last N
        for (let i = 0; i < toRemove && i < messages.length; i++) {
          try {
            const article = messages[i];
            if (article && article.parentNode && article.isConnected) {
              // Directly remove the article element - it's the main container
              article.remove();
            }
          } catch (error) {
            // Silently handle errors to avoid console spam
            // Individual message removal failures shouldn't break the extension
          }
        }
      }
    } catch (error) {
      console.error('Error trimming messages:', error);
    } finally {
      isProcessing = false;
    }
  }

  // Setup mutation observer to watch for new messages
  function setupObserver() {
    if (observer) {
      observer.disconnect();
    }

    observer = new MutationObserver((mutations) => {
      let shouldTrim = false;
      
      for (const mutation of mutations) {
        if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
          // Check if any added node is an article element or contains articles
          for (const node of mutation.addedNodes) {
            if (node.nodeType === Node.ELEMENT_NODE) {
              // Check if it's an article or contains articles
              const isArticle = node.tagName === 'ARTICLE';
              const containsArticle = node.querySelector && node.querySelector('article');
              
              if (isArticle || containsArticle) {
                shouldTrim = true;
                break;
              }
            }
          }
        }
        
        if (shouldTrim) break;
      }
      
      if (shouldTrim) {
        // Debounce trimming to avoid excessive calls
        setTimeout(() => {
          trimMessages();
        }, 500);
      }
    });

    // Observe the entire document body for changes
    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  // Initialize
  async function init() {
    await loadSettings();
    
    // Wait for page to be ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        setupObserver();
        // Initial trim after a delay to let page load
        setTimeout(trimMessages, 2000);
      });
    } else {
      setupObserver();
      setTimeout(trimMessages, 2000);
    }
    
    // Also trim periodically as a fallback (every 10 seconds)
    setInterval(trimMessages, 10000);
  }

  init();
})();
