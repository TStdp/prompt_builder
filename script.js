const form = document.getElementById("portfolioForm");
const promptOutput = document.getElementById("generatedPrompt");
const projectsList = document.getElementById("projectsList");
const addProjectBtn = document.getElementById("addProjectBtn");
const achievementsList = document.getElementById("achievementsList");
const addAchievementBtn = document.getElementById("addAchievementBtn");
const copyPromptBtn = document.getElementById("copyPromptBtn");
const copyBtnText = document.getElementById("copyBtnText");
const fillDemoBtn = document.getElementById("fillDemoBtn");
const clearFormBtn = document.getElementById("clearFormBtn");
const toast = document.getElementById("toast");

const MAX_PROJECTS = 2;
let achievementCount = 0;

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function updateProjectUIState() {
  const projectBoxes = projectsList.querySelectorAll(".project-item");
  const count = projectBoxes.length;

  // Remove empty state note if projects exist
  const existingNote = projectsList.querySelector(".empty-projects-note");
  if (count === 0 && !existingNote) {
    const note = document.createElement("div");
    note.className = "empty-projects-note";
    note.textContent = "0 projects selected — Your prompt will replace projects.html with about.html (a dedicated About Me & Statement of Purpose page).";
    projectsList.appendChild(note);
  } else if (count > 0 && existingNote) {
    existingNote.remove();
  }

  // Renumber projects
  projectBoxes.forEach((box, idx) => {
    box.querySelector(".project-heading").textContent = `Project ${idx + 1}`;
  });

  // Update Add Project button state
  addProjectBtn.disabled = count >= MAX_PROJECTS;
  addProjectBtn.textContent = count >= MAX_PROJECTS
    ? "Maximum 2 Projects Reached"
    : `+ Add Engineering Project (${count}/${MAX_PROJECTS})`;
}

function createProjectRow(data = {}) {
  const currentCount = projectsList.querySelectorAll(".project-item").length;
  if (currentCount >= MAX_PROJECTS) return;

  const box = document.createElement("div");
  box.className = "sub-box project-item";
  box.innerHTML = `
    <div class="sub-box-top">
      <h3 class="project-heading">Project ${currentCount + 1}</h3>
      <button type="button" class="remove-btn">Remove Project</button>
    </div>
    <div class="grid-2">
      <div class="field">
        <label>Project Title &amp; Your Role *</label>
        <input type="text" class="proj-title" placeholder="e.g., Smart Flood Early-Warning Buoy (Team Lead & Embedded Coder)" value="${escapeHtml(data.title || "")}" />
      </div>
      <div class="field">
        <label>Skills &amp; Tools Involved *</label>
        <input type="text" class="proj-skills" placeholder="e.g., C++, ESP32, Ultrasonic Sensor, LoRa, Fusion 360" value="${escapeHtml(data.skills || "")}" />
      </div>
    </div>
    <div class="field">
      <label>How You Built It (Design, Assembly &amp; Testing) *</label>
      <textarea class="proj-process" rows="3" placeholder="Step-by-step: how did you design, wire, code, and test it?">${escapeHtml(data.process || "")}</textarea>
    </div>
    <div class="grid-2">
      <div class="field">
        <label>Challenge Faced *</label>
        <textarea class="proj-challenge" rows="3" placeholder="What technical bug, hardware limit, or sensor noise did you face?">${escapeHtml(data.challenge || "")}</textarea>
      </div>
      <div class="field">
        <label>How You Solved It &amp; Final Result *</label>
        <textarea class="proj-solution" rows="3" placeholder="What fix did you engineer, and what measurable outcome did you get?">${escapeHtml(data.solution || "")}</textarea>
      </div>
    </div>
    <div class="field">
      <label>Project Photo Filename(s) / URL in BSD</label>
      <input type="text" class="proj-img" placeholder="e.g., flood-buoy.jpg, circuit-diagram.png" value="${escapeHtml(data.img || "")}" />
    </div>
  `;

  box.querySelector(".remove-btn").addEventListener("click", () => {
    box.remove();
    updateProjectUIState();
    buildPrompt();
  });

  box.querySelectorAll("input, textarea").forEach((el) => {
    el.addEventListener("input", buildPrompt);
  });

  projectsList.appendChild(box);
  updateProjectUIState();
}

function createAchievementRow(data = {}) {
  achievementCount += 1;
  const row = document.createElement("div");
  row.className = "achievement-item";
  row.innerHTML = `
    <div class="achievement-top">
      <span class="achievement-label">Achievement / Contest #${achievementCount}</span>
      <button type="button" class="remove-btn">Remove</button>
    </div>
    <div class="grid-2">
      <div class="field">
        <label>Contest / Camp / Activity Name</label>
        <input type="text" class="ach-name" placeholder="e.g., POSN Computer Camp 2 / Thailand Robotics Competition" value="${escapeHtml(data.name || "")}" />
      </div>
      <div class="field">
        <label>Year &amp; Award / Level</label>
        <input type="text" class="ach-award" placeholder="e.g., 2025 — Silver Medal / National Finalist" value="${escapeHtml(data.award || "")}" />
      </div>
    </div>
    <div class="grid-2">
      <div class="field">
        <label>What You Did &amp; Learned</label>
        <input type="text" class="ach-desc" placeholder="e.g., Designed autonomous line-tracking algorithm and PID control" value="${escapeHtml(data.desc || "")}" />
      </div>
      <div class="field">
        <label>Certificate Photo Filename in BSD (Optional)</label>
        <input type="text" class="ach-img" placeholder="e.g., posn-cert.jpg" value="${escapeHtml(data.img || "")}" />
      </div>
    </div>
  `;

  row.querySelector(".remove-btn").addEventListener("click", () => {
    row.remove();
    renumberAchievements();
    buildPrompt();
  });

  row.querySelectorAll("input").forEach((input) => {
    input.addEventListener("input", buildPrompt);
  });

  achievementsList.appendChild(row);
  renumberAchievements();
}

function renumberAchievements() {
  const items = achievementsList.querySelectorAll(".achievement-item");
  items.forEach((item, idx) => {
    item.querySelector(".achievement-label").textContent = `Achievement / Contest #${idx + 1}`;
  });
}

function val(id, fallback = "[Not provided]") {
  const el = document.getElementById(id);
  if (!el) return fallback;
  const trimmed = el.value.trim();
  return trimmed ? trimmed : fallback;
}

function buildPrompt() {
  const siteLang = val("siteLang", "English");
  const visualTheme = val("visualTheme", "Clean Navy & White Engineering Blueprint");
  const extraFeaturesInput = document.getElementById("extraFeatures").value.trim();

  const fullName = val("fullName", "[Student Full Name]");
  const schoolInfo = val("schoolInfo", "[High School & Program]");
  const targetMajor = val("targetMajor", "[Target University & Engineering Major]");
  const profileImg = val("profileImg", "profile.jpg");
  const tagline = val("tagline", "[One-line engineering tagline]");
  const statement = val("statement", "[Student Statement of Purpose]");

  const projectBoxes = projectsList.querySelectorAll(".project-item");
  const hasProjects = projectBoxes.length > 0;

  let architectureBlock = "";
  let profileSectionBlock = "";
  let projectsOrAboutSectionBlock = "";
  let navLinksList = "";

  if (hasProjects) {
    const countLabel = projectBoxes.length === 1 ? "1 featured engineering project" : `${projectBoxes.length} featured engineering projects`;
    architectureBlock = `- Multi-Page Architecture (with a sticky top navigation bar + mobile hamburger menu linking all 4 pages):
  1) index.html — Home & About Me (Hero banner, student photo, Statement of Purpose, target faculty, quick overview of skills, and featured project preview buttons)
  2) projects.html — Engineering Projects Showcase (Detailed case studies of the ${countLabel} below)
  3) achievements.html — Achievements, Contests & Technical Skills (Structured timeline/cards for contests/camps + categorized technical skill badges)
  4) contact.html — Contact & Links (Direct email with interactive one-click "Copy Email" button, phone/Line ID, external links, and clean contact message form)`;

    profileSectionBlock = `==================================================
2. STUDENT PROFILE & STATEMENT OF PURPOSE (HOME / ABOUT ME)
==================================================
- Full Name: ${fullName}
- High School & Study Program: ${schoolInfo}
- Target University & Engineering Major: ${targetMajor}
- Personal Tagline: "${tagline}"
- Profile Photo in BSD: ${profileImg}
- Statement of Purpose:
"${statement}"`;

    let projectsDetails = "";
    projectBoxes.forEach((box, idx) => {
      const num = idx + 1;
      const pTitle = box.querySelector(".proj-title").value.trim() || `[Project ${num} Title & Role]`;
      const pSkills = box.querySelector(".proj-skills").value.trim() || `[Project ${num} Skills & Tools]`;
      const pProcess = box.querySelector(".proj-process").value.trim() || `[How Project ${num} was built and tested]`;
      const pChallenge = box.querySelector(".proj-challenge").value.trim() || `[Technical challenge faced in Project ${num}]`;
      const pSolution = box.querySelector(".proj-solution").value.trim() || `[How the problem was solved and final result]`;
      const pImg = box.querySelector(".proj-img").value.trim() || `project${num}.jpg`;

      projectsDetails += `--- PROJECT ${num} ---
- Title & Role: ${pTitle}
- Skills & Tools Involved: ${pSkills}
- How It Was Built: ${pProcess}
- Challenge Faced: ${pChallenge}
- How I Solved It & Final Result: ${pSolution}
- Project ${num} BSD Image(s): ${pImg}

`;
    });

    const sectionTitle = projectBoxes.length === 1
      ? "3. FEATURED ENGINEERING PROJECT (1 PROJECT)"
      : `3. FEATURED ENGINEERING PROJECTS (${projectBoxes.length} PROJECTS)`;

    projectsOrAboutSectionBlock = `==================================================
${sectionTitle}
==================================================
Display each project as a well-structured engineering case study card/section with clear subheadings: Overview & Tools, How It Was Built, Technical Challenge, and Solution & Result.

${projectsDetails.trim()}`;

    navLinksList = "index.html, projects.html, achievements.html, and contact.html";
  } else {
    architectureBlock = `- Multi-Page Architecture (with a sticky top navigation bar + mobile hamburger menu linking all 4 pages):
  1) index.html — Home (Hero banner with student photo, personal tagline, target university & engineering major, quick overview of skills, and navigation buttons to About Me and Achievements)
  2) about.html — About Me & Engineering Motivation (Dedicated page featuring the full Statement of Purpose, academic background, and why I want to study engineering)
  3) achievements.html — Achievements, Contests & Technical Skills (Structured timeline/cards for contests/camps + categorized technical skill badges)
  4) contact.html — Contact & Links (Direct email with interactive one-click "Copy Email" button, phone/Line ID, external links, and clean contact message form)`;

    profileSectionBlock = `==================================================
2. STUDENT PROFILE & HERO INTRO (HOME PAGE)
==================================================
- Full Name: ${fullName}
- High School & Study Program: ${schoolInfo}
- Target University & Engineering Major: ${targetMajor}
- Personal Tagline: "${tagline}"
- Profile Photo in BSD: ${profileImg}`;

    projectsOrAboutSectionBlock = `==================================================
3. ABOUT ME & STATEMENT OF PURPOSE (ABOUT PAGE — about.html)
==================================================
Present the student's background, academic readiness, and engineering motivation clearly on about.html:
- Statement of Purpose:
"${statement}"`;

    navLinksList = "index.html, about.html, achievements.html, and contact.html";
  }

  const achRows = achievementsList.querySelectorAll(".achievement-item");
  let achievementsText = "";
  if (achRows.length === 0) {
    achievementsText = "- [Add your competitions, POSN camps, awards, and STEM activities here]";
  } else {
    achRows.forEach((row, index) => {
      const name = row.querySelector(".ach-name").value.trim() || `[Contest/Activity ${index + 1}]`;
      const award = row.querySelector(".ach-award").value.trim() || "[Year / Award]";
      const desc = row.querySelector(".ach-desc").value.trim() || "[What you did & learned]";
      const img = row.querySelector(".ach-img").value.trim();
      achievementsText += `${index + 1}. ${name} (${award}) — ${desc}${img ? ` [BSD Image: ${img}]` : ""}
`;
    });
  }

  const skillsProg = val("skillsProg", "[Programming & Software skills]");
  const skillsHw = val("skillsHw", "[Hardware, CAD & Lab tools]");
  const skillsMath = val("skillsMath", "[Math, Science & Analytical skills]");
  const skillsSoft = val("skillsSoft", "[Languages & Soft skills]");

  const email = val("email", "[student@email.com]");
  const phoneLine = val("phoneLine", "[Phone / Line ID]");
  const githubLink = val("githubLink", "");

  const featuresInstruction = extraFeaturesInput
    ? `- Student Requested Extra Features (Follow Strictly): ${extraFeaturesInput}
- Motion & Polish: Stick strictly to the student's requested extra features above, and add only subtle, non-intrusive hover transitions and page-entry animations that enhance the UI without interfering with those features.`
    : `- Interactive & Motion Polish: Add subtle, tasteful animations (such as smooth fade-in reveals when entering each page and gentle hover lift/glow effects on cards, buttons, and skill badges) alongside interactive elements like a one-click "Copy Email" button.`;

  const prompt = `Act as an expert front-end web developer and university engineering admissions advisor. Build a complete, clean, responsive multi-page Engineering Admissions Portfolio Website.

==================================================
1. WEBSITE STRUCTURE, TONE & DESIGN REQUIREMENTS
==================================================
- Language: ${siteLang}
- Visual Style & Color Theme: ${visualTheme}
- Tone & Visual Personality: The portfolio should look formal and credible for Thai university engineering admissions committees, yet still feel interactive, modern, and fun—incorporating subtle engineering design touches (such as clean grid accents, schematic/blueprint dividers, or technical telemetry-style badges).
${featuresInstruction}
${architectureBlock}
- Image Handling: Use the exact uploaded BSD image filenames/paths listed below so all photos load cleanly. Make sure images have clean framing, subtle shadows, and responsive sizing.

${profileSectionBlock}

${projectsOrAboutSectionBlock}

==================================================
4. ACHIEVEMENTS, CONTESTS & ACTIVITIES (ACHIEVEMENT PAGE — achievements.html)
==================================================
${achievementsText.trim()}

==================================================
5. TECHNICAL & PERSONAL SKILLS (ACHIEVEMENT PAGE — achievements.html)
==================================================
- Programming & Software: ${skillsProg}
- Hardware, CAD & Lab Tools: ${skillsHw}
- Math, Science & Analytical Skills: ${skillsMath}
- Languages & Soft Skills: ${skillsSoft}

==================================================
6. CONTACT INFORMATION & EXTERNAL LINKS (CONTACT PAGE — contact.html)
==================================================
- Email: ${email}
- Phone / Line ID: ${phoneLine}${githubLink ? `
- GitHub / LinkedIn / Profile Link: ${githubLink}` : ""}

==================================================
CONTENT & UX RULES
==================================================
- Use authentic, grounded engineering language based strictly on the facts above (do not invent fake awards or exaggerated claims).
- Keep the layout scannable for Thai university engineering professors reviewing portfolios in 2–3 minutes.
- Ensure all navigation links between ${navLinksList} work seamlessly.`;

  promptOutput.value = prompt;
}

// Copy Prompt to Clipboard
copyPromptBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(promptOutput.value);
  } catch (err) {
    promptOutput.select();
    document.execCommand("copy");
  }

  copyBtnText.textContent = "Copied!";
  copyPromptBtn.classList.add("copied");
  toast.classList.add("show");

  setTimeout(() => {
    copyBtnText.textContent = "Copy Prompt";
    copyPromptBtn.classList.remove("copied");
    toast.classList.remove("show");
  }, 2400);
});

// Add Project Button
addProjectBtn.addEventListener("click", () => {
  createProjectRow();
  buildPrompt();
});

// Add Achievement Button
addAchievementBtn.addEventListener("click", () => {
  createAchievementRow();
  buildPrompt();
});

// Fill Sample Engineering Student Data
fillDemoBtn.addEventListener("click", () => {
  document.getElementById("siteLang").value = "English (for International Engineering Programs)";
  document.getElementById("visualTheme").value = "Clean Navy & White Engineering Blueprint with subtle circuit-line accents and cyan highlights";
  document.getElementById("extraFeatures").value = "Interactive skill badges, project image showcase, and one-click Copy Email button";

  document.getElementById("fullName").value = "Nattapong Srisuk (Ton)";
  document.getElementById("schoolInfo").value = "Suankularb Wittayalai School (Gifted Science-Math Program, GPAX 3.91)";
  document.getElementById("targetMajor").value = "Computer & Robotics Engineering, Chulalongkorn University";
  document.getElementById("profileImg").value = "ton-profile.jpg";
  document.getElementById("tagline").value = "Building practical embedded systems and AI tools to solve everyday community challenges.";
  document.getElementById("statement").value =
    "My interest in engineering began when our neighborhood experienced sudden flash flooding and residents lacked real-time water level alerts. Combining physics, microcontroller programming, and iterative prototyping taught me how hardware and software work together to protect communities. At university, I want to deepen my skills in embedded systems and robotics to design reliable, low-cost infrastructure technologies for Thailand.";

  projectsList.innerHTML = "";
  createProjectRow({
    title: "Solar-Powered Flood Early-Warning Buoy (Team Lead & Firmware Developer)",
    skills: "C++, ESP32, Waterproof Ultrasonic Sensor, LoRa, Fusion 360, 3D Printing",
    process: "Designed a waterproof 3D-printed housing in Fusion 360, wired an ESP32 with an ultrasonic distance sensor and solar charging module, and programmed automated Line/web alerts when water levels rise rapidly.",
    challenge: "Surface ripples and rain caused noisy ultrasonic readings, triggering false flood warnings during field tests in a local canal.",
    solution: "Implemented a median-filter algorithm taking 15 samples per burst and added a stilling-well PVC pipe around the sensor, reducing false readings by 94% over a 2-week test.",
    img: "flood-buoy-prototype.jpg, sensor-wiring.jpg"
  });
  createProjectRow({
    title: "Offline Rice Leaf Disease Classifier App (Solo Developer)",
    skills: "Python, TensorFlow Lite, OpenCV, HTML/CSS/JavaScript",
    process: "Collected and augmented 2,400 labeled leaf images, trained a lightweight MobileNetV2 model, and converted it to TensorFlow Lite inside a mobile-friendly web interface that works offline in rural farms.",
    challenge: "Model accuracy dropped significantly when photos were taken under harsh midday sunlight or shadows.",
    solution: "Added brightness/contrast normalization in OpenCV preprocessing and retrained with outdoor lighting augmentations, improving field validation accuracy from 76% to 91%.",
    img: "rice-ai-demo.jpg"
  });

  achievementsList.innerHTML = "";
  achievementCount = 0;
  createAchievementRow({
    name: "POSN Computer Olympiad Camp 2 (สอวน. คอมพิวเตอร์ ค่าย 2)",
    award: "2025 — Selected Camper",
    desc: "Solved algorithmic problems in C++ covering dynamic programming, graph theory, and data structures.",
    img: "posn-camp2-cert.jpg"
  });
  createAchievementRow({
    name: "Thailand Youth Robotics & IoT Challenge",
    award: "2025 — 1st Runner-Up (National Level)",
    desc: "Led sensor calibration and autonomous navigation coding for a disaster-response rover.",
    img: "robotics-award.jpg"
  });
  createAchievementRow({
    name: "School Robotics & Maker Club",
    award: "2024–2025 — Vice President",
    desc: "Organized weekly Arduino & 3D-printing workshops for 45 junior high school students.",
    img: "maker-club-workshop.jpg"
  });

  document.getElementById("skillsProg").value = "C/C++, Python, HTML5, CSS3, JavaScript, Git";
  document.getElementById("skillsHw").value = "ESP32, Arduino, Raspberry Pi, Fusion 360, 3D Printing, Soldering";
  document.getElementById("skillsMath").value = "Calculus, Mechanics, Electromagnetism, Data Visualization";
  document.getElementById("skillsSoft").value = "Thai (Native), English (IELTS 7.0), Technical Pitching, Team Leadership";

  document.getElementById("email").value = "nattapong.srisuk@example.com";
  document.getElementById("phoneLine").value = "089-555-0192 / Line: ton_maker";
  document.getElementById("githubLink").value = "https://github.com/ton-engineering";

  buildPrompt();
});

// Clear Form
clearFormBtn.addEventListener("click", () => {
  form.reset();
  projectsList.innerHTML = "";
  createProjectRow();
  createProjectRow();
  achievementsList.innerHTML = "";
  achievementCount = 0;
  createAchievementRow();
  createAchievementRow();
  buildPrompt();
});

// Attach live listeners to all static inputs
form.querySelectorAll("input, select, textarea").forEach((el) => {
  el.addEventListener("input", buildPrompt);
  el.addEventListener("change", buildPrompt);
});

// Initialize with 2 project rows and 2 achievement rows
createProjectRow();
createProjectRow();
createAchievementRow();
createAchievementRow();
buildPrompt();
