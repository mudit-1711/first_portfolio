# Modern Portfolio Website

A clean, responsive, and interactive single-page portfolio website built with HTML, CSS, and Vanilla JavaScript.

## 🚀 Features

- **Modern Design**: Glassmorphism, smooth gradients, and clean typography.
- **Dark/Light Mode**: Persists user preference via LocalStorage.
- **Dynamic Content**: All content is managed in `script.js` for easy local access.
- **Responsive**: Fully optimized for mobile, tablet, and desktop.
- **Contact Integration**: Supports Google Forms (opens in new tab + embeds automatically).
- **Animations**: Scroll-reveal effects and hover interactions.

## 🛠 Setup & Customization

### 1. Update Profile Data
Edit `script.js` and modify the `profileData` object at the top of the file.
- **links**: Add your LinkedIn, Instagram, and Topmate URLs.
- **projects**: Add your projects. If empty, a "Coming Soon" card will appear.

### 2. Configure Contact Form
1. Create a Google Form.
2. Click "Send" -> "Link" -> Copy the URL.
3. Open `script.js`.
4. Replace the value of `GOOGLE_FORM_URL` at the top of the file:
   ```javascript
   const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform";
   ```

## 🏃‍♂️ How to Run Locally

You can now simply open `index.html` in your browser!

### Option A: Double Click
Simply double-click `index.html` to view your portfolio.

### Option B: VS Code Live Server (Optional)
1. Install the "Live Server" extension in VS Code.
2. Right-click `index.html`.
3. Select **"Open with Live Server"**.

## 📂 Project Structure

- `index.html`: Main HTML structure.
- `styles.css`: All styling, variables, and animations.
- `script.js`: Logic, data, and interactions.
- `profile.json`: (Backup) Original data source.

---
*Built with ❤️ using Vanilla Web Technologies.*
