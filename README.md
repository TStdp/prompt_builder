# BSD Engineering Portfolio Prompt Builder

A lightweight, zero-dependency **HTML, CSS, and JavaScript** web app for workshop students to enter their engineering portfolio details and generate a ready-to-copy AI prompt for the **BSD platform**.

## Features
- **Section 3 — Completed Engineering Projects (0 to 2):** Add up to 2 completed builds with tools, build process, technical challenge, and measurable result.
- **Section 3.a — Engineering Project Ideas (0 to 2):** Students without completed projects (or those wanting to showcase future university projects) can add up to 2 project ideas explaining what the project is, how they plan to build it, and the expected result.
- **Automatic Fallback to `about.html`:** If both Completed Projects (3) and Project Ideas (3.a) are empty (0 total), the generated prompt replaces `projects.html` with **`about.html`** and places the student's Statement of Purpose on that page.
- **Section 7 — Optional Extracurricular Activities & Hobbies:** Students can add non-academic activities (sports, music, volunteering, clubs) with an optional BSD photo, which is automatically included on the Projects page (`projects.html`, or `about.html` if 0 projects/ideas).

## How to Deploy to GitHub & Vercel
1. Unzip this folder so `index.html`, `style.css`, `script.js`, and `README.md` are at the root level.
2. Create a new repository on **GitHub** and upload all files.
3. Log in to **Vercel** (`vercel.com`), click **Add New → Project**, import your GitHub repository, keep the Framework Preset as **Other**, and click **Deploy**.
