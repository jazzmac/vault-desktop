# Building Vault Desktop Application

This document explains how to build the Vault Desktop application for different platforms using Tauri.

## Prerequisites

### General Requirements
- Node.js (v18+)
- Rust and Cargo
- Ruby (3.4.3+)
- Rails 8.0.2+

### Platform-specific Requirements

#### For macOS builds:
- Xcode Command Line Tools
- macOS 10.13+ (for universal builds)

#### For Windows builds:
- Microsoft C++ Build Tools
- Windows SDK
- WebView2 Runtime

#### For Linux builds:
- `libc6-dev`
- `libgtk-3-dev`
- `libwebkit2gtk-4.0-dev`
- `libappindicator3-dev`
- `librsvg2-dev`
- `patchelf`

## Build Targets

The application supports the following build targets:

- **macOS**: `.app` bundle (Universal Binary - Intel + Apple Silicon)
- **Windows**: `.msi` installer and `.exe` executable
- **Linux**: `.deb` package and AppImage

## Build Commands

### Development Build
```bash
npm run tauri:build:debug
```

### Production Builds

#### Build for current platform:
```bash
npm run tauri:build
```

#### Build for specific platforms:
```bash
# macOS Universal (Intel + Apple Silicon)
npm run build:mac

# Windows (x64)
npm run build:windows

# Linux (x64)
npm run build:linux

# Build for all platforms (requires cross-compilation setup)
npm run build:all
```

## Build Process

1. **Asset Compilation**: Rails assets are precompiled for production
2. **Rust Compilation**: The Tauri backend is compiled for the target platform
3. **Bundle Creation**: Platform-specific installers/packages are created
4. **Code Signing**: (Optional) Digital signatures are applied

## Output Locations

Built applications will be available in:
```
src-tauri/target/release/bundle/
├── macos/          # macOS .app bundles
├── msi/            # Windows .msi installers
├── deb/            # Linux .deb packages
└── appimage/       # Linux AppImage files
```

## Cross-Platform Building

### From macOS:
- ✅ **macOS**: Native building supported
- ⚠️ **Windows**: Requires additional setup (see Windows Cross-Compilation)
- ⚠️ **Linux**: Requires Docker or Linux VM

### From Windows:
- ⚠️ **macOS**: Not supported (requires macOS/Xcode)
- ✅ **Windows**: Native building supported  
- ⚠️ **Linux**: Requires WSL2 or Linux VM

### From Linux:
- ⚠️ **macOS**: Not supported (requires macOS/Xcode)
- ⚠️ **Windows**: Requires Wine and additional setup
- ✅ **Linux**: Native building supported

## Windows Cross-Compilation (from macOS/Linux)

To build Windows binaries from macOS or Linux, you'll need:

1. **Install Windows target**:
   ```bash
   rustup target add x86_64-pc-windows-msvc
   ```

2. **Install cross-compilation tools**:
   ```bash
   # On macOS with Homebrew
   brew install mingw-w64
   
   # On Linux
   sudo apt-get install gcc-mingw-w64
   ```

3. **Configure Cargo** (create `.cargo/config.toml`):
   ```toml
   [target.x86_64-pc-windows-msvc]
   linker = "x86_64-w64-mingw32-gcc"
   ```

## Code Signing

### macOS Code Signing:
1. Get an Apple Developer ID Certificate
2. Update `tauri.conf.json`:
   ```json
   "macOS": {
     "signingIdentity": "Developer ID Application: Your Name"
   }
   ```

### Windows Code Signing:
1. Get a Code Signing Certificate
2. Update `tauri.conf.json`:
   ```json
   "windows": {
     "certificateThumbprint": "YOUR_CERT_THUMBPRINT",
     "timestampUrl": "http://timestamp.comodoca.com"
   }
   ```

## CI/CD Pipeline

For automated builds, consider using:
- **GitHub Actions**: Cross-platform builds in the cloud
- **GitLab CI**: Docker-based builds
- **Custom Jenkins**: Self-hosted solution

Example GitHub Actions workflow available in `.github/workflows/build.yml`

## Application Details

- **Name**: Vault Desktop
- **Version**: 0.1.0
- **Identifier**: com.jazzmac.vault
- **Publisher**: JazzMac
- **Category**: Productivity

## Troubleshooting

### Common Issues:

1. **Missing dependencies**: Install platform-specific requirements
2. **Rust target not found**: Add target with `rustup target add <target>`
3. **Code signing fails**: Check certificate configuration
4. **WebView issues**: Ensure WebView2 (Windows) or WebKit (Linux) is installed

### Build Logs:
Check `src-tauri/target/release/` for detailed build logs and error messages.

## Distribution

Built applications can be distributed through:
- Direct download from your website
- App stores (Mac App Store, Microsoft Store)
- Package managers (Homebrew, Chocolatey, APT)
- Auto-updater (built into Tauri)

For more information, see the [Tauri documentation](https://tauri.app/v1/guides/building/).
