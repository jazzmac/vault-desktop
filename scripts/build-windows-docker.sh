#!/bin/bash

set -e

echo "🐳 Building Vault Desktop for Windows using Docker..."

# Create a temporary Dockerfile for Windows builds
cat > Dockerfile.windows << 'EOF'
FROM rust:1.75-windowsservercore

# Install Node.js
RUN powershell -Command \
    "Invoke-WebRequest -Uri 'https://nodejs.org/dist/v20.10.0/node-v20.10.0-x64.msi' -OutFile 'node.msi'; \
     Start-Process msiexec.exe -ArgumentList '/i node.msi /quiet /norestart' -Wait; \
     Remove-Item -Force node.msi"

# Install Tauri CLI
RUN npm install -g @tauri-apps/cli@^2.8.3

# Install Visual Studio Build Tools (required for MSVC)
RUN powershell -Command \
    "Invoke-WebRequest -Uri 'https://aka.ms/vs/17/release/vs_buildtools.exe' -OutFile 'vs_buildtools.exe'; \
     Start-Process -FilePath './vs_buildtools.exe' -ArgumentList '--quiet', '--wait', '--add', 'Microsoft.VisualStudio.Workload.VCTools' -Wait; \
     Remove-Item -Force vs_buildtools.exe"

WORKDIR /app
COPY . .

RUN npm install
RUN npm run build:windows

EOF

# Build using Docker with Windows containers
echo "📦 Building Docker image for Windows build..."
docker build -f Dockerfile.windows -t vault-windows-builder .

echo "🏗️ Running Windows build in Docker container..."
docker run --rm -v "$(pwd)/src-tauri/target:/app/src-tauri/target" vault-windows-builder

echo "🧹 Cleaning up..."
rm -f Dockerfile.windows

echo "✅ Windows build completed!"
echo "📁 Built files are available in: src-tauri/target/x86_64-pc-windows-msvc/release/bundle/"
