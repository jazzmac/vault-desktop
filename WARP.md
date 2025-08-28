# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Application Overview

Vault is a Rails 8.0.2 application with a modern stack featuring:
- PostgreSQL database with multiple databases for cache, queue, and cable
- Hotwire (Turbo + Stimulus) for interactive frontend
- Tailwind CSS for styling
- Solid Cache, Solid Queue, and Solid Cable for Rails infrastructure
- Kamal for deployment
- Docker support for containerized deployment

## Development Commands

### Setup and Installation
```bash
bin/setup              # Complete application setup (install deps, prepare DB, start server)
bin/setup --skip-server  # Setup without starting the development server
bundle install         # Install Ruby dependencies only
```

### Running the Application
```bash
bin/dev               # Start development server with Foreman (web + CSS watcher)
bin/rails server     # Start Rails server only (port 3000)
bin/rails tailwindcss:watch  # Watch and compile Tailwind CSS
```

### Database Operations
```bash
bin/rails db:prepare  # Create and migrate database
bin/rails db:migrate  # Run pending migrations
bin/rails db:seed     # Seed the database
bin/rails db:reset    # Drop, create, migrate, and seed
bin/rails dbconsole   # Open PostgreSQL console
```

### Testing
```bash
bin/rails test        # Run all tests
bin/rails test test/models/user_test.rb  # Run specific test file
bin/rails test:system  # Run system tests with Capybara/Selenium
```

### Code Quality and Linting
```bash
bin/rubocop           # Run RuboCop linter (Rails Omakase configuration)
bin/rubocop -a        # Auto-correct RuboCop violations
bin/brakeman          # Run security analysis
```

### Asset Management
```bash
bin/rails assets:precompile  # Compile assets for production
bin/rails importmap:install  # Install JavaScript dependencies
```

### Deployment (Kamal)
```bash
bin/kamal setup       # Initial deployment setup
bin/kamal deploy      # Deploy application
bin/kamal console     # Open Rails console on remote server
bin/kamal shell       # Open shell on remote server
bin/kamal logs        # Tail application logs
bin/kamal dbc         # Open database console on remote server
```

## Architecture and Structure

### Database Architecture
The application uses PostgreSQL with a multi-database setup:
- **Primary**: Main application data (`vault_development`/`vault_production`)
- **Cache**: Solid Cache storage (`vault_production_cache`)
- **Queue**: Solid Queue job storage (`vault_production_queue`)
- **Cable**: Action Cable WebSocket data (`vault_production_cable`)

### Modern Rails Stack Components
- **Solid Queue**: Background job processing integrated with Puma in development
- **Solid Cache**: Database-backed caching layer
- **Solid Cable**: Database-backed Action Cable adapter
- **Propshaft**: Modern asset pipeline replacement
- **Importmap**: ES modules without bundling

### Frontend Architecture
- **Hotwire**: Turbo for SPA-like navigation, Stimulus for JavaScript behavior
- **Tailwind CSS**: Utility-first CSS framework with live reloading via `bin/dev`
- **Import Maps**: Modern JavaScript module loading without complex bundling

### Development Environment
- **Ruby Version**: 3.4.3 (configured in `.ruby-version`)
- **Foreman**: Process management via `Procfile.dev` (web server + CSS watcher)
- **Debug Gem**: Configured for remote debugging with lazy loading
- **Parallel Testing**: Test suite configured to run with multiple workers

### Code Quality Standards
- **RuboCop Rails Omakase**: Opinionated Ruby styling for Rails applications
- **Brakeman**: Static security analysis for Rails applications
- **Parallel Testing**: Leverages multiple processors for faster test execution

### Production Deployment
- **Kamal**: Modern deployment tool for containerized Rails applications
- **Docker**: Application containerization with multi-stage builds
- **Thruster**: HTTP asset caching and compression for Puma
- **SSL**: Automatic Let's Encrypt certificates via proxy configuration
