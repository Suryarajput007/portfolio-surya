# Surya Rajput — Portfolio Website

A personal portfolio website built with HTML, CSS, and JavaScript.  
Designed to be hosted on **GitHub Pages** — zero backend required.

## 🚀 Deploy to GitHub Pages (Step-by-Step)

### Step 1 — Create a GitHub Repository
1. Go to [github.com](https://github.com) and log in.
2. Click **New repository**.
3. Name it exactly: `suryarajput107.github.io`  
   _(Replace `suryarajput107` with your GitHub username)_
4. Set it to **Public**.
5. Click **Create repository**.

### Step 2 — Upload the Files
1. In the new repo, click **Add file → Upload files**.
2. Upload all three files:
   - `index.html`
   - `style.css`
   - `main.js`
3. Click **Commit changes**.

### Step 3 — Enable GitHub Pages
1. Go to **Settings → Pages** in your repo.
2. Under **Source**, select `main` branch, `/ (root)`.
3. Click **Save**.
4. Wait ~60 seconds, then visit:  
   `https://suryarajput107.github.io`

---

## 📁 File Structure

```
portfolio/
├── index.html     ← Main HTML page
├── style.css      ← All styles
├── main.js        ← Interactivity (terminal, animations, form)
└── README.md      ← This file
```

## ✏️ Customization Tips

- **Update your portfolio URL** in `index.html` under the Contact section (replace `yourportfolio.com`).
- **Add a profile photo**: Place your image as `avatar.jpg` in the folder and add `<img src="avatar.jpg">` in the hero section.
- **Add more projects**: Duplicate a `.project-card` div in `index.html`.
- **Change colors**: Edit the CSS variables at the top of `style.css` under `:root`.

## 🌐 Tech Stack
- Pure HTML5, CSS3, Vanilla JavaScript
- Google Fonts (Syne + Space Mono)
- No frameworks, no build tools — works anywhere
