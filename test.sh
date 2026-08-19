#!/bin/bash
# =================================
# Build & Test Script
# =================================
set -e

echo "Installing dependencies..."
npm install

echo "Starting app in background..."
node app.js &
APP_PID=$!

# Give the server a moment to start
sleep 3

echo "Checking health endpoint..."
if curl -sf http://localhost:3000/health > /dev/null; then
  echo "Health check passed."
  RESULT=0
else
  echo "Health check FAILED."
  RESULT=1
fi

echo "Stopping app..."
kill $APP_PID

exit $RESULT
