const form = document.getElementById("portfolioForm");
const promptOutput = document.getElementById("generatedPrompt");
const achievementsList = document.getElementById("achievementsList");
const addAchievementBtn = document.getElementById("addAchievementBtn");
const copyPromptBtn = document.getElementById("copyPromptBtn");
const copyBtnText = document.getElementById("copyBtnText");
const fillDemoBtn = document.getElementById("fillDemoBtn");
const clearFormBtn = document.getElementById("clearFormBtn");
const toast = document.getElementById("toast");

let achievementCount = 0;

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

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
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

  const p1Title = val("p1Title", "[Project 1 Title & Role]");
  const p1Skills = val("p1Skills", "[Project 1 Skills & Tools]");
  const p1Process = val("p1Process", "[How Project 1 was built and tested]");
  const p1Challenge = val("p1Challenge", "[Technical challenge faced in Project 1]");
  const p1Solution = val("p1Solution", "[How the problem was solved and final result]");
  const p1Img = val("p1Img", "project1.jpg");

  const p2Title = val("p2Title", "[Project 2 Title & Role]");
  const p2Skills = val("p2Skills", "[Project 2 Skills & Tools]");
  const p2Process = val("p2Process", "[How Project 2 was built and tested]");
  const p2Challenge = val("p2Challenge", "[Technical challenge faced in Project 2]");
  const p2Solution = val("p2Solution", "[How the problem was solved and final result]");
  const p2Img = val("p2Img", "project2.jpg");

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
    : `- Interactive & Motion Polish: Add subtle, tasteful animations (such as smooth fade-in reveals when entering each page and gentle hover lift/glow effects on project cards, buttons, and skill badges) alongside interactive elements like a one-click "Copy Email" button.`;

  const prompt = `Act as an expert front-end web developer and university engineering admissions advisor. Build a complete, clean, responsive multi-page Engineering Admissions Portfolio Website.

==================================================
1. WEBSITE STRUCTURE, TONE & DESIGN REQUIREMENTS
==================================================
- Language: ${siteLang}
- Visual Style & Color Theme: ${visualTheme}
- Tone & Visual Personality: The portfolio should look formal and credible for Thai university engineering admissions committees, yet still feel interactive, modern, and fun—incorporating subtle engineering design touches (such as clean grid accents, schematic/blueprint dividers, or technical telemetry-style badges).
${featuresInstruction}
- Multi-Page Architecture (with a sticky top navigation bar + mobile hamburger menu linking all 4 pages):
  1) index.html — Home & About Me (Hero banner, student photo, Statement of Purpose, target faculty, quick overview of skills, and featured project preview buttons)
  2) projects.html — Engineering Projects Showcase (Detailed case studies of the 2 featured engineering projects below)
  3) achievements.html — Achievements, Contests & Technical Skills (Structured timeline/cards for contests/camps + categorized technical skill badges)
  4) contact.html — Contact & Links (Direct email with interactive one-click "Copy Email" button, phone/Line ID, external links, and clean contact message form)
- Image Handling: Use the exact uploaded BSD image filenames/paths listed below so all photos load cleanly. Make sure images have clean framing, subtle shadows, and responsive sizing.

==================================================
2. STUDENT PROFILE & STATEMENT OF PURPOSE (HOME / ABOUT ME)
==================================================
- Full Name: ${fullName}
- High School & Study Program: ${schoolInfo}
- Target University & Engineering Major: ${targetMajor}
- Personal Tagline: "${tagline}"
- Profile Photo in BSD: ${profileImg}
- Statement of Purpose:
"${statement}"

==================================================
3. FEATURED ENGINEERING PROJECTS (2 PROJECTS ONLY)
==================================================
Display each project as a well-structured engineering case study card/section with clear subheadings: Overview & Tools, How It Was Built, Technical Challenge, and Solution & Result.

--- PROJECT 1 ---
- Title & Role: ${p1Title}
- Skills & Tools Involved: ${p1Skills}
- How It Was Built: ${p1Process}
- Challenge Faced: ${p1Challenge}
- How I Solved It & Final Result: ${p1Solution}
- Project 1 BSD Image(s): ${p1Img}

--- PROJECT 2 ---
- Title & Role: ${p2Title}
- Skills & Tools Involved: ${p2Skills}
- How It Was Built: ${p2Process}
- Challenge Faced: ${p2Challenge}
- How I Solved It & Final Result: ${p2Solution}
- Project 2 BSD Image(s): ${p2Img}

==================================================
4. ACHIEVEMENTS, CONTESTS & ACTIVITIES
==================================================
${achievementsText.trim()}

==================================================
5. TECHNICAL & PERSONAL SKILLS
==================================================
- Programming & Software: ${skillsProg}
- Hardware, CAD & Lab Tools: ${skillsHw}
- Math, Science & Analytical Skills: ${skillsMath}
- Languages & Soft Skills: ${skillsSoft}

==================================================
6. CONTACT INFORMATION & EXTERNAL LINKS
==================================================
- Email: ${email}
- Phone / Line ID: ${phoneLine}${githubLink ? `
- GitHub / LinkedIn / Profile Link: ${githubLink}` : ""}

==================================================
CONTENT & UX RULES
==================================================
- Use authentic, grounded engineering language based strictly on the facts above (do not invent fake awards or exaggerated claims).
- Keep the layout scannable for Thai university engineering professors reviewing portfolios in 2–3 minutes.
- Ensure all navigation links between index.html, projects.html, achievements.html, and contact.html work seamlessly.`;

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

  document.getElementById("p1Title").value = "Solar-Powered Flood Early-Warning Buoy (Team Lead & Firmware Developer)";
  document.getElementById("p1Skills").value = "C++, ESP32, Waterproof Ultrasonic Sensor, LoRa, Fusion 360, 3D Printing";
  document.getElementById("p1Process").value =
    "Designed a waterproof 3D-printed housing in Fusion 360, wired an ESP32 with an ultrasonic distance sensor and solar charging module, and programmed automated Line/web alerts when water levels rise rapidly.";
  document.getElementById("p1Challenge").value =
    "Surface ripples and rain caused noisy ultrasonic readings, triggering false flood warnings during field tests in a local canal.";
  document.getElementById("p1Solution").value =
    "Implemented a median-filter algorithm taking 15 samples per burst and added a stilling-well PVC pipe around the sensor, reducing false readings by 94% over a 2-week test.";
  document.getElementById("p1Img").value = "flood-buoy-prototype.jpg, sensor-wiring.jpg";

  document.getElementById("p2Title").value = "Offline Rice Leaf Disease Classifier App (Solo Developer)";
  document.getElementById("p2Skills").value = "Python, TensorFlow Lite, OpenCV, HTML/CSS/JavaScript";
  document.getElementById("p2Process").value =
    "Collected and augmented 2,400 labeled leaf images, trained a lightweight MobileNetV2 model, and converted it to TensorFlow Lite inside a mobile-friendly web interface that works offline in rural farms.";
  document.getElementById("p2Challenge").value =
    "Model accuracy dropped significantly when photos were taken under harsh midday sunlight or shadows.";
  document.getElementById("p2Solution").value =
    "Added brightness/contrast normalization in OpenCV preprocessing and retrained with outdoor lighting augmentations, improving field validation accuracy from 76% to 91%.";
  document.getElementById("p2Img").value = "rice-ai-demo.jpg";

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

// Initialize with 2 blank achievement rows
createAchievementRow();
createAchievementRow();
buildPrompt();
