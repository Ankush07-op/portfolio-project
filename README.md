# Ankush Pandey | Personal Portfolio

A premium, modern, and fully responsive personal portfolio website showcasing my skills, projects, and contact information. Built from scratch using semantic HTML5, custom vanilla CSS3 variables, and modern vanilla JavaScript.

---

## ✨ Features

* **Glassmorphism Design System:** Frosted glass headers, borders, and input fields using `-webkit-backdrop-filter` and transparency configurations.
* **Resilient Light/Dark Themes:** Switchable themes with dark-obsidian and light-slate palette states, stored and preserved across browser sessions via `localStorage` (with sandboxed fallback capability).
* **Fluid Scroll Reveal Animations:** Built using a lightweight `IntersectionObserver` in JavaScript that hooks CSS animation classes to fade/slide elements in as they enter the viewport.
* **Dynamic Projects Grid:** Project details and tech badges are stored in a JavaScript database structure and rendered dynamically on page load to prevent layout duplication.
* **Responsive Navigation Drawer:** Slide-in hamburger side drawer for mobile and tablet formats.
* **Formspree Contact Form:** Form validation and asynchronous submission states (`Sending...`, `Success`, `Error`) with clear user alerts.

---

## 📁 File Structure

```
portfolio_project/
│
├── index.html            # Semantic site markup & SEO headers
├── css/
│   └── style.css         # Styling system, responsive grid queries, and variables
├── js/
│   └── main.js           # Dynamic renderers, scroll animations, and drawer controllers
├── images/               # Screenshots, thumbnails, and profile photos
└── optimize_images.ps1   # PowerShell utility script to compress large assets
```

---

## 🚀 Getting Started

### 1. Run it Locally

Since this is a static website, you can host it locally in a few different ways:

* **Method A (Easiest):** Open `index.html` directly in your browser.
* **Method B (VS Code):** Install the **Live Server** extension (by Ritwick Dey) in VS Code, open `index.html`, and click **Go Live** at the bottom right.
* **Method C (Terminal):** Open a command line inside the project root directory and run:
  ```bash
  # Using Python
  python -m http.server 8080
  
  # Using Node.js
  npx http-server -p 8080
  ```
  Then navigate to `http://localhost:8080`.

---

---

## 🛠️ Built With

* **Markup:** Semantic HTML5
* **Styling:** Custom Vanilla CSS3 (Variables, Flexbox, CSS Grid)
* **Logic:** Vanilla JavaScript (ES6+, DOM API, Intersection Observer API)
* **Form Handler:** [Formspree](https://formspree.io/)
* **Typography:** [Outfit & Inter (Google Fonts)](https://fonts.google.com/)
