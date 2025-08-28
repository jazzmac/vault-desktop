# Tauri Desktop Integration

This Rails application includes a Tauri desktop wrapper that provides a native desktop experience for the Vault user management system.

## What is Tauri?

Tauri is a framework for building tiny, fast, and secure desktop applications with web technologies. It combines a Rust backend with a web frontend to create native desktop applications.

## Features

- **Native Desktop App**: Run Vault as a native desktop application on macOS, Windows, and Linux
- **Secure**: Tauri provides built-in security features and sandboxing
- **Fast**: Lightweight compared to Electron-based solutions
- **Rails Integration**: Seamlessly integrates with the existing Rails application

## Development

### Prerequisites

- Rust (installed via rustup)
- Node.js and npm
- All Rails prerequisites

### Running in Development

1. **Start both Rails and Tauri in development mode:**
   ```bash
   npm run dev
   ```
   This will start both the Rails server and the Tauri development window.

2. **Start Rails only:**
   ```bash
   npm run rails:dev
   # or
   bin/dev
   ```

3. **Start Tauri only (Rails must be running on port 3000):**
   ```bash
   npm run tauri:dev
   ```

### Building the Desktop App

1. **Build for production:**
   ```bash
   npm run build
   ```
   This creates a distributable desktop application in `src-tauri/target/release/`.

## Project Structure

```
vault/
├── src-tauri/                 # Tauri Rust backend
│   ├── src/
│   │   ├── main.rs           # Application entry point
│   │   └── lib.rs            # Core application logic
│   ├── tauri.conf.json       # Tauri configuration
│   ├── Cargo.toml            # Rust dependencies
│   └── icons/                # Application icons
├── app/javascript/
│   └── tauri.js              # Tauri API integration for Rails
└── package.json              # Node.js dependencies and scripts
```

## Configuration

### Tauri Configuration (`src-tauri/tauri.conf.json`)

- **Window Settings**: Size, title, resizability
- **Build Settings**: Development and production URLs
- **Bundle Settings**: Icons, targets, identifier

### Rails Configuration

The Rails application includes desktop-specific configurations in `config/environments/development.rb`:

- Headers optimized for webview rendering
- CORS settings for local desktop access
- Security settings for desktop environment

## Tauri APIs Available

The desktop app provides JavaScript APIs accessible through `window.TauriAPI`:

### `TauriAPI.checkIfDesktop()`
Returns `true` if running in the desktop app.

### `TauriAPI.getAppInfo()`
Returns application information from the Rust backend.

### `TauriAPI.openExternalUrl(url)`
Opens URLs in the system browser instead of the app.

### `TauriAPI.addDesktopStyling()`
Automatically applies desktop-specific CSS classes.

## Desktop Features

- **Native Window Controls**: Standard window controls (minimize, maximize, close)
- **Desktop Integration**: Proper desktop notifications and system integration
- **Offline Capable**: Can work offline (depending on Rails app configuration)
- **Auto-Updates**: Can be configured for automatic application updates

## Icons

Desktop application icons are stored in `src-tauri/icons/` and include:
- `icon.icns` (macOS)
- `icon.ico` (Windows)  
- Various PNG sizes for different platforms

To update icons, replace the files in the icons directory and rebuild.

## Debugging

1. **Rust Backend Logs**: Check terminal where `npm run tauri:dev` is running
2. **Frontend Console**: Open developer tools in the Tauri window (Cmd+Option+I on macOS)
3. **Rails Logs**: Standard Rails logs in `log/development.log`

## Distribution

After building with `npm run build`, you'll find:

- **macOS**: `.dmg` file in `src-tauri/target/release/bundle/dmg/`
- **Windows**: `.exe` installer in `src-tauri/target/release/bundle/msi/`
- **Linux**: `.deb` or `.rpm` packages in respective bundle directories

## Security

Tauri applications are secure by default:
- **CSP (Content Security Policy)**: Configured to prevent XSS
- **API Allowlist**: Only explicitly allowed APIs are accessible
- **Sandboxing**: The webview is sandboxed from system resources

## Troubleshooting

### Port 3000 Already in Use
If Rails can't start on port 3000:
```bash
lsof -ti:3000 | xargs kill -9
```

### Rust Build Errors
Update Rust toolchain:
```bash
rustup update
```

### Permission Errors on macOS
The built app might need to be signed for distribution. For development, you can bypass Gatekeeper:
```bash
xattr -cr /path/to/Vault.app
```
