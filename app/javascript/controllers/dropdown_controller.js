import { Controller } from "@hotwired/stimulus"

// Connects to data-controller="dropdown"
export default class extends Controller {
  static targets = ["menu"]
  static values = { open: Boolean }

  connect() {
    console.log("Dropdown controller connected")
    // Close dropdown when clicking outside
    this.clickOutsideHandler = this.clickOutside.bind(this)
    document.addEventListener("click", this.clickOutsideHandler)
  }

  disconnect() {
    document.removeEventListener("click", this.clickOutsideHandler)
  }

  toggle(event) {
    event.preventDefault()
    console.log("Dropdown toggle clicked")
    
    // Close all other dropdowns first
    document.querySelectorAll('[data-controller="dropdown"]').forEach(element => {
      if (element !== this.element) {
        const controller = this.application.getControllerForElementAndIdentifier(element, "dropdown")
        if (controller && controller.openValue) {
          controller.close()
        }
      }
    })

    // Toggle this dropdown
    this.openValue = !this.openValue
  }

  close() {
    this.openValue = false
  }

  openValueChanged() {
    console.log("Dropdown openValue changed to:", this.openValue)
    if (this.hasMenuTarget) {
      if (this.openValue) {
        this.menuTarget.classList.remove("hidden")
        console.log("Dropdown opened")
      } else {
        this.menuTarget.classList.add("hidden")
        console.log("Dropdown closed")
      }
    }
  }

  clickOutside(event) {
    if (!this.element.contains(event.target)) {
      this.close()
    }
  }
}
