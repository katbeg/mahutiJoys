#!/bin/bash
# Deploy joys build output to mahuti-wp theme
# Usage: ./deploy.sh

DIST_DIR="./dist"
TARGET_DIR="../mahuti/mahuti-wp/wp-content/themes/mahuti/joys"

if [ ! -d "$DIST_DIR" ]; then
  echo "Error: dist/ folder not found. Run 'npm run build' first."
  exit 1
fi

if [ ! -d "$TARGET_DIR" ]; then
  echo "Error: Target directory not found: $TARGET_DIR"
  echo "Adjust TARGET_DIR in this script if mahuti-wp is in a different location."
  exit 1
fi

echo "Copying build output to mahuti-wp..."

# Copy all built files (JS, CSS, HTML, fonts, images)
# but preserve the public/ data folder in target
cp "$DIST_DIR"/* "$TARGET_DIR"/ 2>/dev/null

echo "Done. Files copied to: $TARGET_DIR"
echo "Remember to commit and push in mahuti-wp."
