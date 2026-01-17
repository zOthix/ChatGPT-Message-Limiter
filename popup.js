// Popup script for ChatGPT Message Limiter

document.addEventListener('DOMContentLoaded', async () => {
  const messageLimitInput = document.getElementById('messageLimit');
  const saveBtn = document.getElementById('saveBtn');
  const resetBtn = document.getElementById('resetBtn');
  const statusDiv = document.getElementById('status');
  const currentLimitSpan = document.getElementById('currentLimit');
  const currentStatusDiv = document.getElementById('currentStatus');

  // Update current status display
  function updateCurrentStatus(limit) {
    currentLimitSpan.textContent = limit;
    currentStatusDiv.classList.add('active');
  }

  // Validate input on change
  messageLimitInput.addEventListener('input', (e) => {
    const value = parseInt(e.target.value, 10);
    if (isNaN(value) || value < 1) {
      e.target.setCustomValidity('Please enter a number between 1 and 1000');
      e.target.style.borderColor = '#ef4444';
    } else if (value > 1000) {
      e.target.setCustomValidity('Maximum value is 1000');
      e.target.style.borderColor = '#ef4444';
    } else {
      e.target.setCustomValidity('');
      e.target.style.borderColor = '#e5e7eb';
    }
  });

  // Load current settings
  async function loadSettings() {
    try {
      const result = await chrome.storage.sync.get(['messageLimit']);
      if (result.messageLimit !== undefined) {
        const value = parseInt(result.messageLimit, 10);
        if (!isNaN(value) && value >= 1 && value <= 1000) {
          messageLimitInput.value = value;
          updateCurrentStatus(value);
        } else {
          updateCurrentStatus(50);
        }
      } else {
        updateCurrentStatus(50);
      }
    } catch (error) {
      console.error('Error loading settings:', error);
      showStatus('Error loading settings. Using default.', 'error');
      updateCurrentStatus(50);
      setTimeout(() => {
        statusDiv.className = 'status';
        statusDiv.textContent = '';
      }, 3000);
    }
  }

  loadSettings();

  // Save settings
  saveBtn.addEventListener('click', async () => {
    const value = parseInt(messageLimitInput.value, 10);
    
    if (isNaN(value) || value < 1) {
      showStatus('❌ Please enter a valid number (1 or greater)', 'error');
      messageLimitInput.focus();
      return;
    }
    
    if (value > 1000) {
      showStatus('❌ Maximum value is 1000', 'error');
      messageLimitInput.focus();
      return;
    }

    try {
      await chrome.storage.sync.set({ messageLimit: value });
      updateCurrentStatus(value);
      showStatus(`✅ Settings saved! Keeping last ${value} messages.`, 'success');
      
      // Clear status after 3 seconds
      setTimeout(() => {
        statusDiv.className = 'status';
        statusDiv.textContent = '';
      }, 3000);
    } catch (error) {
      console.error('Error saving settings:', error);
      showStatus('❌ Error saving settings', 'error');
    }
  });

  // Reset to default
  resetBtn.addEventListener('click', async () => {
    const defaultValue = 50;
    messageLimitInput.value = defaultValue;
    
    try {
      await chrome.storage.sync.set({ messageLimit: defaultValue });
      updateCurrentStatus(defaultValue);
      showStatus(`✅ Reset to default: ${defaultValue} messages`, 'success');
      
      setTimeout(() => {
        statusDiv.className = 'status';
        statusDiv.textContent = '';
      }, 3000);
    } catch (error) {
      console.error('Error resetting settings:', error);
      showStatus('❌ Error resetting settings', 'error');
    }
  });

  // Show status message
  function showStatus(message, type) {
    statusDiv.textContent = message;
    statusDiv.className = `status ${type}`;
  }

  // Allow Enter key to save
  messageLimitInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      saveBtn.click();
    }
  });
});
