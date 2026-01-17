# ChatGPT Message Limiter Extension

A browser extension that automatically removes old messages from ChatGPT conversations, keeping only the last N messages visible. This helps improve performance and reduce memory usage during long conversations.

## Features

- ✨ **Automatic Message Trimming** - Removes old messages when new ones are added
- ⚙️ **Configurable Limit** - Set how many messages to keep (1-1000, default: 50)
- 🎨 **Modern UI** - Beautiful, intuitive popup interface
- 🔄 **Real-time Updates** - Settings apply immediately without page refresh
- 💾 **Settings Sync** - Your preferences sync across browser instances
- 🚀 **Performance Boost** - Reduces memory usage and improves page performance
- 🔒 **Privacy First** - No data collection, all settings stored locally
- ✅ **Works with ChatGPT** - Supports chatgpt.com and chat.openai.com

## Installation

### Chrome/Edge/Brave (Chromium-based browsers)

1. Open your browser and navigate to `chrome://extensions/` (or `edge://extensions/` for Edge)
2. Enable "Developer mode" (toggle in the top right)
3. Click "Load unpacked"
4. Select the `gptExtension` folder (this repository)
5. The extension should now be installed and ready to use

### Firefox

1. Open Firefox and navigate to `about:debugging`
2. Click "This Firefox"
3. Click "Load Temporary Add-on"
4. Select the `manifest.json` file from this repository

## Usage

1. Navigate to [ChatGPT](https://chatgpt.com) or [chat.openai.com](https://chat.openai.com)
2. Click the extension icon in your browser toolbar
3. The popup will show your current message limit
4. Enter the number of messages you want to keep (1-1000, default: 50)
5. Click "Save" to apply your settings
6. The extension will automatically trim old messages as new ones are added

**Tip**: You can see your current limit in the status indicator at the top of the popup.

## Configuration

- **Message Limit**: The number of recent messages to keep (1-1000)
- **Default**: 50 messages
- Settings are synced across your browser instances

## How It Works

The extension uses a `MutationObserver` to watch for new `<article>` elements (messages) being added to the ChatGPT page. When a new message is detected:

1. It finds all `<article>` elements on the page
2. If there are more than N messages, it removes the oldest ones
3. Only the last N messages remain visible in the DOM
4. This process happens automatically in real-time

The extension runs efficiently with debouncing and periodic checks to ensure optimal performance.

## Project Structure

### Core Files
- `manifest.json` - Extension configuration (Manifest V3)
- `content.js` - Main script that monitors and trims messages
- `popup.html` - Modern settings UI with gradient design
- `popup.js` - Settings management and UI logic
- `icon*.png` - Extension icons (16x16, 48x48, 128x128)
- `icon.svg` - Source SVG icon

### Documentation
- `README.md` - This file
- `LICENSE` - MIT License
- `CHANGELOG.md` - Version history
- `PUBLISHING.md` - Guide for publishing to Chrome Web Store/Firefox Add-ons
- `privacy-policy.html` - Privacy policy for store listings

### Utilities
- `create-package.sh` - Script to create ZIP file for publishing
- `.gitignore` - Git ignore rules

## Important Notes

- **DOM-only**: The extension works by removing DOM elements, so trimmed messages won't be visible but may still be in ChatGPT's conversation history
- **Page Refresh**: If you refresh the page, all messages will reload from ChatGPT's servers (this is expected behavior)
- **No Data Loss**: The extension only affects the visible DOM, not the actual conversation data stored on ChatGPT's servers
- **Privacy**: All settings are stored locally in your browser using Chrome's sync storage API

## Troubleshooting

If messages aren't being trimmed:
1. Make sure you're on `chatgpt.com` or `chat.openai.com`
2. Check that the extension is enabled in `chrome://extensions/`
3. Try refreshing the ChatGPT page (F5 or Ctrl+R)
4. Check the browser console (F12) for any errors
5. Verify your message limit is set correctly in the popup
6. Make sure you have more messages than your limit (e.g., if limit is 50, you need 51+ messages)

## Development

### Building for Production

To create a package for publishing:

```bash
./create-package.sh
```

This will create a ZIP file excluding development files.

### Contributing

Feel free to submit issues, fork the repository, and create pull requests. Any contributions are welcome!

## License

MIT License - see [LICENSE](LICENSE) file for details. Feel free to modify and distribute.
