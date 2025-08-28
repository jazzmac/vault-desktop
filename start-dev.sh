#!/bin/bash

# Vault Desktop Development Startup Script
echo "🚀 Starting Vault Desktop Development Environment..."

# Kill any existing Rails servers
echo "🛑 Stopping any existing Rails servers..."
pkill -f puma 2>/dev/null
rm -f tmp/pids/server.pid

# Start Rails server in background
echo "📋 Starting Rails server on port 3000..."
bin/rails server -d

# Wait for Rails server to start
echo "⏳ Waiting for Rails server to start..."
sleep 3

# Check if Rails server is running
if lsof -Pi :3000 -sTCP:LISTEN -t >/dev/null ; then
    echo "✅ Rails server is running on http://localhost:3000"
    
    # Start Tauri app
    echo "🖥️  Starting Tauri desktop app..."
    npm run tauri dev
else
    echo "❌ Rails server failed to start on port 3000"
    echo "   Please check the logs and try again:"
    echo "   tail -f log/development.log"
    exit 1
fi
