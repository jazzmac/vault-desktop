// Tauri API integration for Rails frontend
// This file provides helper functions to interact with the Tauri desktop app

class TauriAPI {
  constructor() {
    this.isDesktop = this.checkIfDesktop();
    if (this.isDesktop) {
      console.log('🚀 Running in Tauri desktop app');
    }
  }

  // Check if running inside Tauri
  checkIfDesktop() {
    return typeof window.__TAURI__ !== 'undefined';
  }

  // Get app information from Tauri
  async getAppInfo() {
    if (!this.isDesktop) return null;
    
    try {
      const { invoke } = window.__TAURI__.core;
      return await invoke('get_app_info');
    } catch (error) {
      console.error('Failed to get app info:', error);
      return null;
    }
  }

  // Open external URL (useful for links that should open in system browser)
  async openExternalUrl(url) {
    if (!this.isDesktop) {
      // Fallback for web version
      window.open(url, '_blank');
      return;
    }

    try {
      const { invoke } = window.__TAURI__.core;
      await invoke('open_external_url', { url });
    } catch (error) {
      console.error('Failed to open external URL:', error);
      // Fallback
      window.open(url, '_blank');
    }
  }

  // Show system notification (if permissions allow)
  async showNotification(title, message) {
    if (!this.isDesktop) {
      // Fallback to browser notifications
      if (Notification.permission === 'granted') {
        new Notification(title, { body: message });
      }
      return;
    }

    // Tauri notifications would go here when available
    console.log(`Desktop notification: ${title} - ${message}`);
  }

  // Add desktop-specific styling
  addDesktopStyling() {
    if (!this.isDesktop) return;

    document.documentElement.classList.add('desktop-app');
    
    // Add some desktop-specific CSS
    const style = document.createElement('style');
    style.textContent = `
      .desktop-app {
        /* Remove any web-specific margins */
        --desktop-padding: 0;
      }
      
      .desktop-app body {
        /* Ensure full height usage */
        min-height: 100vh;
        margin: 0;
        padding: 0;
      }
      
      /* Hide elements that don't make sense in desktop */
      .desktop-app .web-only {
        display: none !important;
      }
      
      /* Style desktop-specific elements */
      .desktop-app .desktop-only {
        display: block !important;
      }
    `;
    document.head.appendChild(style);
  }
}

// Initialize Tauri API
const tauriAPI = new TauriAPI();

// Apply desktop styling if in desktop mode
document.addEventListener('DOMContentLoaded', () => {
  tauriAPI.addDesktopStyling();
  
  // Show app info in console if desktop
  tauriAPI.getAppInfo().then(info => {
    if (info) {
      console.log('App Info:', info);
    }
  });
});

// Export for use in other parts of the application
window.TauriAPI = tauriAPI;
