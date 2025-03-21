---
tags: post
title: "A Smarter Approach to Implementing Dark Mode"
date: "2025-03-10"
permalink: "/posts/implementing-dark-mode/"
---

# **A Smarter Approach to Implementing Dark Mode**  

### **Beyond the Basics: Handling Edge Cases, Performance, and Accessibility**  

Dark mode is no longer just a **nice-to-have** feature—it’s an expectation. Users demand it, browsers support it, and many modern applications include it by default.  

At a glance, implementing dark mode seems simple:  
✅ Define CSS variables.  
✅ Use `prefers-color-scheme`.  
✅ Add a manual toggle.  

But in real-world applications, **things get messy**:  
- **What about images, icons, and third-party components that don’t adapt?**  
- **How do we ensure accessibility beyond just color contrast?**  
- **What’s the best way to handle theming in a scalable app?**  

This guide moves beyond the basics and dives into the **real challenges** of implementing dark mode **properly**—with maintainability, performance, and usability in mind.  

---

## **1. The Standard Approach (And Its Limits)**  

The most common way to enable dark mode is using **CSS variables** and the `prefers-color-scheme` media query:  

### **CSS Setup (Basic Implementation)**  

```css
:root {
  --bg-color: #ffffff;
  --text-color: #000000;
}

@media (prefers-color-scheme: dark) {
  :root {
    --bg-color: #121212;
    --text-color: #ffffff;
  }
}

body {
  background-color: var(--bg-color);
  color: var(--text-color);
  transition: background-color 0.3s, color 0.3s;
}
```

### **Where This Falls Short:**  
✔ **No manual override** – Users can’t switch modes themselves.  
✔ **No handling of images/icons** – Some assets may still be bright.  
✔ **No consideration for third-party components** – External libraries may not respect your theme.  
✔ **No scalability** – Hardcoded variables become unmanageable in larger apps.  

Let's improve on this.

---

## **2. Handling Images, Icons, and Third-Party Components**  

Dark mode isn’t just about background and text colors—**images and UI elements also need to adapt**.  

### **Problem 1: Images That Stay Bright in Dark Mode**  
A common issue is **white-background images that look unnatural in dark mode**.  

✅ **Solution: Use `filter: invert()` for simple fixes**  
If an image has a white background, **inverting colors can help**:  

```css
@media (prefers-color-scheme: dark) {
  img.auto-dark {
    filter: invert(1) hue-rotate(180deg);
  }
}
```

✅ **Solution: Serve Dark Mode-Specific Images**  
For more control, use the `picture` element to load **different assets based on the theme**:  

```html
<picture>
  <source srcset="logo-dark.png" media="(prefers-color-scheme: dark)">
  <img src="logo-light.png" alt="Logo">
</picture>
```

---

### **Problem 2: SVG Icons That Don't Change Colors**  
SVGs don’t automatically adapt in dark mode. The fix? **Make them inherit text color**:  

```css
svg {
  fill: currentColor;
}
```

This ensures that when text color changes in dark mode, **icons update automatically**.

---

### **Problem 3: Third-Party Libraries That Don't Support Themes**  
Many UI libraries don’t respect dark mode by default.  
✅ **Solution: Wrap them in a themed container**  

If a library applies fixed styles, override them at a higher specificity:  

```css
.dark-mode .some-library-component {
  background-color: var(--bg-color);
  color: var(--text-color);
}
```

Some libraries (like Material UI) support theming natively. If your library doesn’t, consider using **CSS variables to enforce dark mode styles.**

---

## **3. Improving Theme Switching with JavaScript (The Right Way)**  

### **Avoiding Inline JavaScript**  
Instead of inserting a script tag directly in HTML, use a **modular approach**:  

#### **dark-mode.js**
```js
function setDarkMode(isEnabled) {
  document.documentElement.classList.toggle("dark-mode", isEnabled);
  localStorage.setItem("darkMode", isEnabled ? "enabled" : "disabled");
}

export function initDarkMode() {
  const savedPreference = localStorage.getItem("darkMode") === "enabled";
  setDarkMode(savedPreference);

  document.getElementById("darkModeToggle").addEventListener("click", () => {
    setDarkMode(!document.documentElement.classList.contains("dark-mode"));
  });
}
```

#### **main.js**
```js
import { initDarkMode } from "./dark-mode.js";
document.addEventListener("DOMContentLoaded", initDarkMode);
```

### **Why This Is Better:**  
✔ **Encapsulated logic** – Dark mode logic is now reusable.  
✔ **Avoids inline JavaScript** – Clean separation of concerns.  
✔ **Respects user preferences on reload** – `localStorage` ensures persistence.  

---

## **4. Implementing Dark Mode in React (Scalable Approach)**  

Using **Styled Components** in React? Let’s do this the right way with **ThemeProvider** and **context**.

### **Step 1: Define Light and Dark Themes**  

```jsx
const lightTheme = {
  background: "#ffffff",
  text: "#000000",
};

const darkTheme = {
  background: "#121212",
  text: "#ffffff",
};
```

### **Step 2: Create a Theme Context**  

```jsx
{% raw %}
import { createContext, useState, useContext } from "react";
import { ThemeProvider } from "styled-components";

const ThemeContext = createContext();

export const ThemeProviderWrapper = ({ children }) => {
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("darkMode") === "enabled"
  );

  return (
    <ThemeContext.Provider value={{ "{{ darkMode, setDarkMode }}" }}>
      <ThemeProvider theme={darkMode ? darkTheme : lightTheme}>
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);

%{ endraw %}
```

### **Step 3: Use the Context in Your App**  

```jsx
import { useTheme } from "./ThemeProvider";

const DarkModeToggle = () => {
  const { darkMode, setDarkMode } = useTheme();

  return (
    <button onClick={() => setDarkMode(!darkMode)}>
      Toggle Dark Mode
    </button>
  );
};
```

✅ **Why This Is Better:**  
✔ Uses **context** for theme management.  
✔ Avoids repetitive `useState` logic in multiple components.  
✔ **Easier to scale** in larger applications.  

---

## **Final Thoughts: What Most People Miss About Dark Mode**  

### **🚀 Accessibility Considerations**
- Ensure **sufficient contrast** for readability.
- Use `prefers-reduced-motion` for users sensitive to animations.

### **⚡ Performance Considerations**
- Avoid heavy CSS animations that can affect scrolling performance.
- If using a **theme switcher**, defer large theme files to prevent unnecessary loading.

### **🎯 What’s Next?**
How do you handle dark mode in your projects? Have you encountered tricky edge cases? Let’s discuss in the comments!  
