# X Cleaner Extension

## 📌 About

X Cleaner is a lightweight Chrome extension that automatically removes trending content and other distracting elements from X (formerly Twitter). It is designed to create a cleaner and more focused browsing experience.

---

## 🎯 Motivation

I built this extension because I was tired of constantly seeing irrelevant trending topics and agenda items on X that do not add any value to my experience.

The goal is to create a simpler, more controlled environment where I can focus only on the content I actually care about.

---

## ⚙️ Features

- Automatically removes trending sections on X
- Works immediately when the page loads
- Continuously monitors dynamic page updates
- No manual interaction required
- Lightweight and fast

---

## 🧩 How it works

The extension injects a content script into `x.com` pages and removes elements matching trending selectors. Since X is a dynamic single-page application (SPA), a `MutationObserver` is used to keep the interface clean in real time.

---

## 🚀 Installation

1. Download or clone this repository  
2. Open Chrome and go to `chrome://extensions/`  
3. Enable **Developer Mode**  
4. Click **Load unpacked**  
5. Select the project folder  
6. Visit X and enjoy a cleaner experience  

---
