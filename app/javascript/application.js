// Configure your import map in config/importmap.rb. Read more: https://github.com/rails/importmap-rails
import "@hotwired/turbo-rails"
import "controllers"
import "flowbite"
import "tauri"

// Initialize Flowbite components after Turbo loads/navigates
document.addEventListener('DOMContentLoaded', initializeFlowbite);
document.addEventListener('turbo:load', initializeFlowbite);
document.addEventListener('turbo:frame-load', initializeFlowbite);

function initializeFlowbite() {
  // Initialize Flowbite dropdowns
  if (window.Flowbite && window.Flowbite.initDropdowns) {
    window.Flowbite.initDropdowns();
  }
  
  // Manual dropdown toggle for user action buttons
  const dropdownButtons = document.querySelectorAll('[data-dropdown-toggle]');
  dropdownButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      e.preventDefault();
      const dropdownId = this.getAttribute('data-dropdown-toggle');
      const dropdown = document.getElementById(dropdownId);
      
      if (dropdown) {
        // Close all other dropdowns first
        document.querySelectorAll('[id^="user_"][id$="_dropdown"]').forEach(otherDropdown => {
          if (otherDropdown !== dropdown) {
            otherDropdown.classList.add('hidden');
          }
        });
        
        // Toggle current dropdown
        dropdown.classList.toggle('hidden');
      }
    });
  });
  
  // Close dropdowns when clicking outside
  document.addEventListener('click', function(e) {
    if (!e.target.closest('[data-dropdown-toggle]') && !e.target.closest('[id^="user_"][id$="_dropdown"]')) {
      document.querySelectorAll('[id^="user_"][id$="_dropdown"]').forEach(dropdown => {
        dropdown.classList.add('hidden');
      });
    }
  });
}
