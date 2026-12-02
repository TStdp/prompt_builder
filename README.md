# BSD Engineering Portfolio Prompt Builder

A lightweight, zero-dependency **HTML, CSS, and JavaScript** web app for workshop students to enter their engineering portfolio details and generate a ready-to-copy AI prompt for the **BSD platform**.

## Features
- **Flexible Project Count (0 to 2 Projects):** Students can add or remove engineering project sections (minimum 0, maximum 2). If 0 projects are added, the generated prompt automatically turns the Projects page into a dedicated **About Me (`about.html`)** page featuring the student's Statement of Purpose.
- **Live Prompt Assembly & One-Click Copy:** Updates in real time as students type and copies directly to the clipboard.

## Files Included
- `index.html` — Structured student portfolio input form + live prompt preview panel with a one-click **Copy Prompt** button.
- `style.css` — Clean, responsive 2-column engineering blueprint UI.
- `script.js` — Dynamic project (0–2) and achievement rows, conditional prompt structure, **Fill Sample Data** demo button, and clipboard copy functionality.

## How to Deploy to GitHub & Vercel
1. Unzip this folder so `index.html`, `style.css`, `script.js`, and `README.md` are at the root level.
2. Create a new repository on **GitHub** and upload all files.
3. Log in to **Vercel** (`vercel.com`), click **Add New → Project**, import your GitHub repository, keep the Framework Preset as **Other**, and click **Deploy**.
