# BSD Engineering Portfolio Prompt Builder (v5)

A lightweight, zero-dependency **HTML, CSS, and JavaScript** web app for workshop students to enter their engineering portfolio details and generate a ready-to-copy AI prompt for the **BSD platform**.

## What Was Fixed & Improved in v5
- **Fixed JS Execution Bug:** Resolved unescaped newline literals inside template strings in `script.js` that previously prevented the script from parsing and stopped buttons/prompt generation from running.
- **Blueprint Studio UI Redesign:** Updated with an engineering blueprint grid header, Space Grotesk + JetBrains Mono typography, color-coded section cards (Completed Projects, Project Ideas, Extracurriculars), and a terminal-style live prompt window with a live mode indicator badge (`Projects Mode` vs. `About Me Mode`).

## How to Deploy to GitHub & Vercel
1. Unzip this folder so `index.html`, `style.css`, `script.js`, and `README.md` are at the root level.
2. Push the files to your **GitHub** repository.
3. Vercel will automatically redeploy (or import the repo on `vercel.com` with Framework Preset = **Other**).
