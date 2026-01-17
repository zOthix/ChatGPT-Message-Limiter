#!/bin/bash
# Script to create a ZIP file for publishing the extension

EXTENSION_NAME="chatgpt-message-limiter"
VERSION=$(grep '"version"' manifest.json | cut -d'"' -f4)
ZIP_NAME="${EXTENSION_NAME}-v${VERSION}.zip"

echo "Creating package for ${EXTENSION_NAME} version ${VERSION}..."

# Remove old ZIP if exists
rm -f "${ZIP_NAME}"

# Create ZIP excluding unnecessary files
zip -r "${ZIP_NAME}" . \
    -x "*.git*" \
    -x "README.md" \
    -x "PUBLISHING.md" \
    -x "CHANGELOG.md" \
    -x "privacy-policy.html" \
    -x "icon.svg" \
    -x "create-package.sh" \
    -x "*.zip" \
    -x ".DS_Store" \
    -x "*.swp" \
    -x "*.swo" \
    -x "*~"

echo ""
echo "✅ Package created: ${ZIP_NAME}"
echo ""
echo "Files included:"
unzip -l "${ZIP_NAME}" | tail -n +4 | head -n -2

echo ""
echo "Ready to upload to Chrome Web Store or Firefox Add-ons!"
