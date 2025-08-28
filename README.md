# Vault Desktop 🔐

> A modern cross-platform desktop user management application built with **Rails 8.0.2** and **Tauri**

[![Build Status](https://github.com/jazzmac/vault-desktop/actions/workflows/build.yml/badge.svg)](https://github.com/jazzmac/vault-desktop/actions/workflows/build.yml)
[![CI](https://github.com/jazzmac/vault-desktop/actions/workflows/ci.yml/badge.svg)](https://github.com/jazzmac/vault-desktop/actions/workflows/ci.yml)

## ✨ Features

- 🖥️ **Cross-platform Desktop App** - Windows, macOS, and Linux support via Tauri
- 🚀 **Modern Web Stack** - Rails 8.0.2 with Hotwire (Turbo + Stimulus)
- 🎨 **Beautiful UI** - Tailwind CSS + Flowbite components with dark mode
- 👥 **Complete User Management** - Full CRUD operations with authentication via Devise
- 🔄 **Real-time Updates** - Turbo-powered responsive interface
- 📱 **Responsive Design** - Works seamlessly on all screen sizes
- 🛡️ **Secure** - Built-in authentication and authorization
- 🏗️ **Automated CI/CD** - GitHub Actions for cross-platform builds

## 🛠️ Tech Stack

### Backend
- **Ruby** 3.4.3+
- **Rails** 8.0.2+
- **SQLite** (development) / **PostgreSQL** (production)
- **Hotwire** (Turbo + Stimulus)
- **Devise** for authentication

### Frontend
- **Tailwind CSS** 4.x
- **Flowbite** UI components
- **Stimulus** controllers
- **Turbo** for real-time updates

### Desktop
- **Tauri** 2.x (Rust-based)
- **Native OS Integration**
- **Auto-updater support**

## 🚀 Quick Start

### Prerequisites

- **Ruby** 3.4.3+ (via [mise](https://mise.jdx.dev/) recommended)
- **Node.js** 18+ and **npm**
- **Rust** 1.75+ (for Tauri)
- **System dependencies**:
  - macOS: Xcode Command Line Tools
  - Windows: Microsoft C++ Build Tools
  - Linux: Build essentials, webkit2gtk, etc.

### Development Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/jazzmac/vault-desktop.git
   cd vault-desktop
   ```

2. **Install dependencies**
   ```bash
   # Ruby dependencies
   bundle install
   
   # Node.js dependencies (for Tauri)
   npm install
   
   # Install Rust targets for cross-compilation (optional)
   rustup target add x86_64-apple-darwin
   rustup target add x86_64-pc-windows-msvc
   rustup target add x86_64-unknown-linux-gnu
   ```

3. **Setup database**
   ```bash
   bin/rails db:setup
   bin/rails db:seed
   ```

4. **Start development environment**
   ```bash
   # Option 1: Use the convenience script
   ./start-dev.sh
   
   # Option 2: Manual startup
   bin/rails server -d    # Start Rails server
   npm run tauri dev      # Start Tauri desktop app
   ```

5. **Open the application**
   - The desktop app will open automatically
   - Or visit http://localhost:3000 in your browser
   - Default login: Use the seeded admin user or create a new account

## 📋 Available Commands

### Development
```bash
# Start both Rails and Tauri
./start-dev.sh

# Rails only
bin/dev                 # Rails with assets
bin/rails server        # Rails server only

# Tauri only
npm run tauri dev      # Desktop app development
npm run tauri build    # Build desktop app
```

### Building
```bash
# Build for current platform
npm run build

# Cross-platform builds (if targets installed)
npm run build:mac      # macOS
npm run build:windows  # Windows
npm run build:linux    # Linux
npm run build:all      # All platforms
```

### Testing & Quality
```bash
# Rails tests
bin/rails test

# Code quality
bin/rubocop            # Ruby linting
bin/brakeman           # Security analysis
```

## 📁 Project Structure

```
vault-desktop/
├── app/                    # Rails application
│   ├── controllers/        # Rails controllers
│   ├── models/             # Rails models
│   ├── views/              # Rails views
│   ├── javascript/         # Stimulus controllers
│   └── assets/             # Stylesheets and images
├── src-tauri/              # Tauri desktop app
│   ├── src/                # Rust source code
│   ├── icons/              # App icons
│   └── tauri.conf.json     # Tauri configuration
├── .github/workflows/      # CI/CD workflows
├── start-dev.sh           # Development startup script
├── BUILD.md               # Build instructions
└── package.json           # Node.js dependencies
```

## 🔧 Configuration

### Environment Variables
Create `.env` file for local configuration:
```env
# Database
DATABASE_URL=sqlite3:db/development.sqlite3

# Rails
RAILS_ENV=development
SECRET_KEY_BASE=your_secret_key

# Tauri (optional)
TAURI_DEV_HOST=http://localhost:3000
```

### Tauri Configuration
Key settings in `src-tauri/tauri.conf.json`:
- **devUrl**: Points to Rails server (http://localhost:3000)
- **beforeBuildCommand**: Precompiles assets for production
- **bundle**: Cross-platform build targets

## 🚢 Deployment

### Desktop App Distribution
1. **GitHub Releases**: Automated via GitHub Actions
2. **Manual Build**: Use platform-specific npm scripts
3. **Code Signing**: Configure certificates for production

### Web App Deployment
1. **Traditional Rails deployment** (Heroku, DigitalOcean, etc.)
2. **Container deployment** using included Dockerfile
3. **Kamal deployment** for modern Rails hosting

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🔗 Links

- **Repository**: [https://github.com/jazzmac/vault-desktop](https://github.com/jazzmac/vault-desktop)
- **Issues**: [https://github.com/jazzmac/vault-desktop/issues](https://github.com/jazzmac/vault-desktop/issues)
- **Releases**: [https://github.com/jazzmac/vault-desktop/releases](https://github.com/jazzmac/vault-desktop/releases)
- **CI/CD**: [https://github.com/jazzmac/vault-desktop/actions](https://github.com/jazzmac/vault-desktop/actions)

---

**Built with ❤️ using Rails, Tauri, and modern web technologies**
