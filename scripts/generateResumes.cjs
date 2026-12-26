const fs = require('fs');
const path = require('path');

// Paths
const DATA_FILE = path.join(__dirname, '../src/data/portfolioData.js');
const MD_OUTPUT = path.join(__dirname, '../Yash_Mantri_Resume.md');
const HTML_OUTPUT = path.join(__dirname, '../resume.html');
const CSS_OUTPUT = path.join(__dirname, '../resume.css');

console.log('Reading portfolio data...');
let rawData = fs.readFileSync(DATA_FILE, 'utf8');

// Clean up imports and Vite variables for Node compatibility
rawData = rawData.replace(/import\s+\w+\s+from\s+['"].+['"];/g, '');
rawData = rawData.replace(/export\s+const\s+/g, 'const ');
rawData = rawData.replace(/oceanPlasticImg/g, 'null');
rawData = rawData.replace(/plantCareImg/g, 'null');
rawData = rawData.replace(/railtechImg/g, 'null');
rawData = rawData.replace(/mobiTrackImg/g, 'null');
rawData = rawData.replace(/smartIrrigationImg/g, 'null');
rawData = rawData.replace(/dataCentreImg/g, 'null');
rawData = rawData.replace(/import\.meta\.env/g, '{}');

const exportSuffix = `
module.exports = {
  personalInfo,
  socialLinks,
  technicalSkills,
  projects,
  certificates,
  education
};
`;

const tempFilePath = path.join(__dirname, 'temp_portfolioData.cjs');
fs.writeFileSync(tempFilePath, rawData + exportSuffix, 'utf8');

const data = require(tempFilePath);
fs.unlinkSync(tempFilePath);
console.log('Successfully loaded portfolio data!');

// Expanded projects content conforming to FAANG recruiter constraints (no emojis, standard sections)
const projectsData = [
  {
    name: 'Ocean Plastic Monitoring System',
    tech: 'React • Flask • YOLOv8 • OpenCV • Arduino',
    overview: 'Automated monitoring platform detecting floating plastic waste and tracking coordinate hotspots in real time.',
    features: [
      'Deployed custom-trained YOLOv8 computer vision models to automate object classification on live video streams.',
      'Interfaced Arduino microcontrollers with GPS and physical sensors to record water parameters and coordinate telemetry.',
      'Built a responsive React mapping dashboard paired with a Flask REST API backend to visualize real-time pollution hotspots.'
    ],
    challenge: 'Overcame high latency and model inference dropouts on low-power remote nodes by implementing frame-skipping algorithms and multi-threaded image processing in OpenCV.',
    result: 'Achieved a verified 90% mAP detection accuracy under varying lighting conditions, tracking coordinates within a <5-meter margin of error.'
  },
  {
    name: 'PlantCare AI',
    tech: 'TensorFlow • Keras • Flask • Python • React • Vercel',
    overview: 'Crop disease diagnostic web application classifying crop leaf anomalies instantly from user-uploaded photos.',
    features: [
      'Fine-tuned convolutional neural network (CNN) architectures utilizing Transfer Learning (MobileNetV2) on crop datasets.',
      'Engineered a responsive, drag-and-drop React upload interface for seamless user photo uploads and visual diagnostic rendering.',
      'Implemented a modular Flask API backend hosting the deep learning models for concurrent inference requests.'
    ],
    challenge: 'Addressed model overfitting on small crop disease datasets by designing an aggressive image data augmentation pipeline (rotation, scaling, shearing) and adding dropout layers.',
    result: 'Attained a 92% classification accuracy across 15+ crop species with an end-to-end inference latency of <2 seconds.'
  },
  {
    name: 'RailTech',
    tech: 'React • Node.js • Express.js • MySQL • JavaScript',
    overview: 'High-concurrency railway reservation web application managing ticket allocations and relational data schemas.',
    features: [
      'Coded secure RESTful APIs in Node/Express for real-time seat checks, seat booking transactions, and unique PNR generation.',
      'Integrated user authentication and transactional state management to prevent reservation session timeouts.',
      'Structured relational MySQL database schemas with foreign keys, indexes, and strict referential integrity rules.'
    ],
    challenge: 'Resolved database race conditions and double-booking anomalies during concurrent reservation attempts by implementing transaction isolation levels and row-level locking.',
    result: 'Decreased search and seat allocation query execution latency by 35% under simulated peak transaction loads.'
  },
  {
    name: 'Smart Irrigation System',
    tech: 'Arduino • Soil Moisture Sensors • Relays • Automation',
    overview: 'Closed-loop automated irrigation system adjusting water flow based on real-time soil moisture telemetry.',
    features: [
      'Calibrated analog soil moisture sensors to read soil moisture content continuously.',
      'Programmed automated relay control on an Arduino MCU to activate water pumps dynamically based on threshold telemetry.',
      'Integrated telemetry feedback alerts to prevent water pump motor damage and monitor system health status.'
    ],
    challenge: 'Mitigated erroneous sensor fluctuations due to soil mineral conductivity by designing a software-based low-pass filter to average sensor readings over time.',
    result: 'Reduced irrigation water consumption by 30% and eliminated manual checking requirements.'
  }
];

// ==========================================
// 1. GENERATE MARKDOWN RESUME (Yash_Mantri_Resume.md)
// ==========================================
function generateMarkdown() {
  const p = data.personalInfo;
  const edu = data.education;

  let md = `# Yash Mantri\n`;
  md += `Chhatrapati Sambhajinagar, Maharashtra, India | +91 8446457566 | yash.mantri24@vit.edu\n`;
  md += `[LinkedIn](${data.socialLinks.linkedin}) | [GitHub](${data.socialLinks.github})\n\n`;
  md += `---\n\n`;

  md += `## Professional Summary\n`;
  md += `Information Technology student at Vishwakarma Institute of Technology with hands-on experience developing AI-powered, full-stack, and IoT applications. Skilled in React, Node.js, Python, Flask, MySQL, and Computer Vision with strong foundations in Data Structures, Algorithms, OOP, DBMS, and Operating Systems. Seeking Software Engineering internship opportunities to build scalable software products.\n\n`;
  md += `---\n\n`;

  md += `## Education\n`;
  md += `**${edu.institution}**\n`;
  md += `*${edu.degree} (${edu.currentYear})*\n`;
  md += `- Cumulative GPA: ${edu.cgpa} / 10.00 | Expected Graduation: May 2028\n`;
  md += `- Key Coursework: Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, Software Engineering\n\n`;
  md += `---\n\n`;

  md += `## Technical Skills\n`;
  
  const order = ['Programming', 'Frontend', 'Backend', 'Databases', 'AI/ML', 'Developer Tools', 'Core CS'];
  const skillMap = {
    'Programming': 'Java, Python, JavaScript, C++, SQL',
    'Frontend': 'React, Tailwind CSS, HTML5, CSS3',
    'Backend': 'Node.js, Express.js, Flask',
    'Databases': 'MySQL, MongoDB, Supabase',
    'AI/ML': 'YOLOv8, TensorFlow, OpenCV, Keras, NumPy, Pandas',
    'Developer Tools': 'Git, GitHub, Postman, VS Code, Vercel',
    'Core CS': 'Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, Software Engineering'
  };

  order.forEach(cat => {
    md += `- **${cat}:** ${skillMap[cat]}\n`;
  });
  md += `\n---\n\n`;

  md += `## Projects\n\n`;
  
  projectsData.forEach(proj => {
    md += `### **${proj.name}**\n`;
    md += `**Tech Stack:** ${proj.tech}\n`;
    md += `*${proj.overview}*\n\n`;
    md += `**Key Features:**\n`;
    proj.features.forEach(f => {
      md += `- ${f}\n`;
    });
    md += `**Technical Challenge:** ${proj.challenge}\n`;
    md += `**Impact:** ${proj.result}\n\n`;
  });

  md += `---\n\n`;

  md += `## Certifications\n`;
  const certOrder = [
    'Microsoft Career Essentials in Generative AI — Microsoft',
    'Introduction to Artificial Intelligence & Deep Learning — Infosys Springboard',
    'Responsive Web Development — Infosys Springboard',
    'Node.js — Infosys Springboard',
    'C Programming — Infosys Springboard',
    'Digital Application Fundamentals — FutureSkills Prime'
  ];
  certOrder.forEach(c => {
    md += `- ${c}\n`;
  });
  md += `\n---\n\n`;

  md += `## Achievements\n`;
  md += `- Maintained an 8.19 CGPA at Vishwakarma Institute of Technology.\n`;
  md += `- Developed four end-to-end software projects spanning AI, Full Stack Development, and IoT.\n`;
  md += `- Active GitHub profile showcasing software engineering projects and continuous learning.\n\n`;

  md += `---\n\n`;

  md += `## Languages\n`;
  md += `- English (Professional Working), Hindi (Full Professional), Marathi (Native)\n`;

  fs.writeFileSync(MD_OUTPUT, md, 'utf8');
  console.log('Generated Yash_Mantri_Resume.md');
}

// ==========================================
// 2. GENERATE HTML RESUME (resume.html)
// ==========================================
function generateHTML() {
  const p = data.personalInfo;
  const edu = data.education;

  let html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${p.name} - Resume</title>
  
  <!-- Google Fonts: Inter -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
  
  <!-- Link to CSS file -->
  <link rel="stylesheet" href="resume.css">
</head>
<body>

  <!-- ACTION BAR (SCREEN ONLY) -->
  <div class="action-bar no-print">
    <div class="action-title">${p.name} - Resume</div>
    <div class="btn-group">
      <a href="index.html" class="btn btn-secondary">
        <svg viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
        Back to Portfolio
      </a>
      <button onclick="window.print()" class="btn btn-primary">
        <svg viewBox="0 0 24 24"><path d="M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3zm-3 11H8v-5h8v5zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm-1-9H6v4h12V3z"/></svg>
        Print / Save PDF
      </button>
    </div>
  </div>

  <!-- RESUME CONTAINER -->
  <div class="resume-container">
    
    <!-- HEADER -->
    <header class="resume-header">
      <h1 class="name">${p.name}</h1>
      <p class="subtitle">ASPIRING SOFTWARE ENGINEER | FULL STACK DEVELOPER</p>
      
      <div class="contact-info">
        <span class="contact-item">
          <svg class="print-hidden" viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
          +91 8446457566
        </span>
        <span class="contact-item">
          <svg class="print-hidden" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
          <a href="mailto:${p.emails.primary}">${p.emails.primary}</a>
        </span>
        <span class="contact-item">
          <svg class="print-hidden" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
          Chhatrapati Sambhajinagar, India
        </span>
        <span class="contact-item">
          <svg class="print-hidden" viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
          <a href="${data.socialLinks.linkedin}" target="_blank">LinkedIn</a>
        </span>
        <span class="contact-item">
          <svg class="print-hidden" viewBox="0 0 24 24"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/></svg>
          <a href="${data.socialLinks.github}" target="_blank">GitHub</a>
        </span>
      </div>
    </header>

    <!-- PROFESSIONAL SUMMARY -->
    <section class="section">
      <h2 class="section-title">Professional Summary</h2>
      <p class="summary-text">
        Information Technology student at Vishwakarma Institute of Technology with hands-on experience developing AI-powered, full-stack, and IoT applications. Skilled in React, Node.js, Python, Flask, MySQL, and Computer Vision with strong foundations in Data Structures, Algorithms, OOP, DBMS, and Operating Systems. Seeking Software Engineering internship opportunities to build scalable software products.
      </p>
    </section>

    <!-- EDUCATION -->
    <section class="section">
      <h2 class="section-title">Education</h2>
      <div class="edu-item">
        <div class="flex-row">
          <span class="bold">${edu.institution}</span>
          <span class="date">Expected May 2028</span>
        </div>
        <div class="flex-row subtitle-row">
          <span class="italic">${edu.degree} (${edu.currentYear})</span>
          <span class="accent-text font-bold">CGPA: ${edu.cgpa} / 10.00</span>
        </div>
        <p class="coursework">
          Key Coursework: Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, Software Engineering
        </p>
      </div>
    </section>

    <!-- TECHNICAL SKILLS -->
    <section class="section">
      <h2 class="section-title">Technical Skills</h2>
      <div class="skills-grid">
        <div class="skills-category">
          <strong>Programming:</strong> <span>Java, Python, JavaScript, C++, SQL</span>
        </div>
        <div class="skills-category">
          <strong>Backend:</strong> <span>Node.js, Express.js, Flask</span>
        </div>
        <div class="skills-category">
          <strong>Frontend:</strong> <span>React, Tailwind CSS, HTML5, CSS3</span>
        </div>
        <div class="skills-category">
          <strong>Databases:</strong> <span>MySQL, MongoDB, Supabase</span>
        </div>
        <div class="skills-category">
          <strong>AI / ML:</strong> <span>YOLOv8, TensorFlow, OpenCV, Keras, NumPy, Pandas</span>
        </div>
        <div class="skills-category">
          <strong>Developer Tools:</strong> <span>Git, GitHub, Postman, VS Code, Vercel</span>
        </div>
        <div class="skills-category" style="grid-column: span 2;">
          <strong>Core CS:</strong> <span>Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, Software Engineering</span>
        </div>
      </div>
    </section>

    <!-- PROJECTS -->
    <section class="section">
      <h2 class="section-title">Projects</h2>
      
      ${projectsData.map(proj => `
      <div class="project-item">
        <div class="project-header">
          <div>
            <span class="bold font-large">${proj.name}</span>
            <span class="accent-text text-sm ml-2">| ${proj.tech}</span>
          </div>
        </div>
        <p class="project-overview">${proj.overview}</p>
        <ul class="bullet-list">
          ${proj.features.map(f => `<li>${f}</li>`).join('')}
        </ul>
        <div class="project-challenge-result">
          <p><strong>Technical Challenge:</strong> ${proj.challenge}</p>
          <p><strong>Impact:</strong> ${proj.result}</p>
        </div>
      </div>`).join('')}
    </section>

    <!-- CERTIFICATIONS -->
    <section class="section">
      <h2 class="section-title">Certifications</h2>
      <div class="certs-grid">
        <div class="cert-item">
          <strong>Microsoft Career Essentials in Generative AI</strong> <span>— Microsoft</span>
        </div>
        <div class="cert-item">
          <strong>Introduction to Artificial Intelligence & Deep Learning</strong> <span>— Infosys Springboard</span>
        </div>
        <div class="cert-item">
          <strong>Responsive Web Development</strong> <span>— Infosys Springboard</span>
        </div>
        <div class="cert-item">
          <strong>Node.js</strong> <span>— Infosys Springboard</span>
        </div>
        <div class="cert-item">
          <strong>C Programming</strong> <span>— Infosys Springboard</span>
        </div>
        <div class="cert-item">
          <strong>Digital Application Fundamentals</strong> <span>— FutureSkills Prime</span>
        </div>
      </div>
    </section>

    <!-- ACHIEVEMENTS & EXTRAS -->
    <div class="extras-grid">
      <section class="section">
        <h2 class="section-title">Achievements</h2>
        <ul class="bullet-list no-indent">
          <li>Maintained an 8.19 CGPA at Vishwakarma Institute of Technology.</li>
          <li>Developed four end-to-end software projects spanning AI, Full Stack Development, and IoT.</li>
          <li>Active GitHub profile showcasing software engineering projects and continuous learning.</li>
        </ul>
      </section>

      <section class="section">
        <h2 class="section-title">Languages</h2>
        <ul class="bullet-list no-indent" style="list-style-type: circle;">
          <li><strong>English</strong> (Professional Working)</li>
          <li><strong>Hindi</strong> (Full Professional)</li>
          <li><strong>Marathi</strong> (Native / Bilingual)</li>
        </ul>
      </section>
    </div>

  </div>

</body>
</html>
`;

  fs.writeFileSync(HTML_OUTPUT, html, 'utf8');
  console.log('Generated resume.html');
}

// ==========================================
// 3. GENERATE CSS (resume.css)
// ==========================================
function generateCSS() {
  const css = `/* RESUME STYLING SYSTEM */
:root {
  --primary: #0f172a;       /* Slate 900 */
  --secondary: #334155;     /* Slate 700 */
  --accent: #1d4ed8;        /* Blue 700 */
  --accent-light: #eff6ff;  /* Blue 50 */
  --border: #e2e8f0;        /* Slate 200 */
  --text-main: #1e293b;     /* Slate 800 */
  --text-muted: #475569;    /* Slate 600 */
  --bg: #ffffff;
  --font-family: 'Inter', system-ui, -apple-system, sans-serif;
  --transition: all 0.2s ease;
}

/* GENERAL STYLE RESET */
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: var(--font-family);
  color: var(--text-main);
  background-color: #f1f5f9;
  line-height: 1.35;
  font-size: 9.5pt;
  padding-top: 60px;
}

a {
  color: inherit;
  text-decoration: none;
  transition: var(--transition);
}

a:hover {
  color: var(--accent);
  text-decoration: underline;
}

/* ACTION BAR (Screen Only) */
.action-bar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 60px;
  background-color: rgba(15, 23, 42, 0.95);
  backdrop-filter: blur(8px);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 2rem;
  z-index: 1000;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  border-bottom: 1px solid rgba(255,255,255,0.1);
}

.action-title {
  color: #fff;
  font-weight: 700;
  font-size: 1.1rem;
  letter-spacing: 0.5px;
}

.btn-group {
  display: flex;
  gap: 0.8rem;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: var(--transition);
  border: none;
}

.btn-primary {
  background-color: var(--accent);
  color: #fff;
}

.btn-primary:hover {
  background-color: #1e40af;
  transform: translateY(-1px);
}

.btn-secondary {
  background-color: rgba(255,255,255,0.1);
  color: #fff;
  border: 1px solid rgba(255,255,255,0.15);
}

.btn-secondary:hover {
  background-color: rgba(255,255,255,0.2);
  transform: translateY(-1px);
}

.btn svg {
  width: 14px;
  height: 14px;
  fill: currentColor;
}

/* RESUME CONTAINER */
.resume-container {
  width: 210mm;
  min-height: 297mm;
  margin: 1.5rem auto;
  background-color: var(--bg);
  padding: 14mm 16mm;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.04);
  border-radius: 4px;
}

/* HEADER */
.resume-header {
  text-align: center;
  margin-bottom: 0.8rem;
}

.name {
  font-size: 20pt;
  font-weight: 800;
  color: var(--primary);
  letter-spacing: -0.5px;
  margin-bottom: 0.1rem;
}

.subtitle {
  font-size: 9pt;
  font-weight: 600;
  color: var(--accent);
  letter-spacing: 0.5px;
  text-transform: uppercase;
  margin-bottom: 0.4rem;
  list-style: none !important;
  list-style-type: none !important;
  display: block !important;
  margin-left: 0 !important;
  padding-left: 0 !important;
}

.subtitle::before,
.subtitle::after,
.resume-header p::before,
.resume-header p::after {
  content: none !important;
  display: none !important;
}

.contact-info {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.8rem 1.2rem;
  font-size: 8.5pt;
  color: var(--text-muted);
  border-bottom: 1.5px solid var(--border);
  padding-bottom: 0.6rem;
}

.contact-item {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
}

.contact-item svg {
  width: 11px;
  height: 11px;
  fill: var(--accent);
}

/* SECTION STRUCTURE */
.section {
  margin-bottom: 0.8rem;
}

.section-title {
  font-size: 10.5pt;
  font-weight: 700;
  color: var(--primary);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  border-bottom: 1.5px solid var(--accent);
  padding-bottom: 0.15rem;
  margin-bottom: 0.4rem;
}

.summary-text {
  text-align: justify;
  font-size: 9pt;
  color: var(--text-main);
  line-height: 1.4;
}

/* EDUCATION */
.edu-item {
  margin-bottom: 0.2rem;
}

.flex-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}

.subtitle-row {
  margin-top: 0.05rem;
  margin-bottom: 0.15rem;
}

.bold {
  font-weight: 700;
  color: var(--primary);
}

.font-large {
  font-size: 9.5pt;
}

.italic {
  font-style: italic;
  color: var(--text-muted);
}

.accent-text {
  color: var(--accent);
}

.font-bold {
  font-weight: 700;
}

.coursework {
  font-size: 8pt;
  color: var(--text-muted);
}

/* SKILLS */
.skills-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.25rem 1.5rem;
  font-size: 8.5pt;
}

.skills-category strong {
  color: var(--primary);
}

.skills-category span {
  color: var(--text-main);
}

/* PROJECTS */
.project-item {
  margin-bottom: 0.5rem;
}

.project-item:last-child {
  margin-bottom: 0;
}

.project-header {
  margin-bottom: 0.15rem;
}

.project-overview {
  font-size: 8.5pt;
  font-style: italic;
  color: var(--text-muted);
  margin-bottom: 0.2rem;
}

.bullet-list {
  list-style-type: disc;
  margin-left: 1.1rem;
  font-size: 8.5pt;
  color: var(--text-main);
  margin-bottom: 0.25rem;
}

.bullet-list li {
  margin-bottom: 0.1rem;
  text-align: justify;
}

.project-challenge-result {
  font-size: 8.5pt;
  background-color: var(--accent-light);
  padding: 0.35rem 0.6rem;
  border-left: 2px solid var(--accent);
  border-radius: 2px;
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  color: var(--text-main);
}

/* CERTIFICATIONS */
.certs-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.2rem 1.5rem;
  font-size: 8.5pt;
}

.cert-item strong {
  color: var(--primary);
}

.cert-item span {
  color: var(--text-muted);
}

/* EXTRAS SIDE-BY-SIDE */
.extras-grid {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 1.5rem;
}

.no-indent {
  margin-left: 1.1rem;
}

/* RESPONSIVE DESIGN */
@media (max-width: 220mm) {
  body {
    padding-top: 60px;
    background-color: var(--bg);
  }
  .resume-container {
    width: 100%;
    min-height: auto;
    margin: 0;
    box-shadow: none;
    padding: 1rem;
  }
  .skills-grid, .certs-grid {
    grid-template-columns: 1fr;
  }
  .extras-grid {
    grid-template-columns: 1fr;
    gap: 0.5rem;
  }
}

/* PRINT ENGINE OPTIMIZATIONS */
@media print {
  body {
    padding-top: 0 !important;
    background: #ffffff !important;
    color: #000000 !important;
  }

  .no-print {
    display: none !important;
  }

  svg,
  .contact-item svg,
  .contact-info svg {
    display: none !important;
  }

  .resume-container {
    width: 100% !important;
    min-height: 100% !important;
    margin: 0 !important;
    padding: 0 !important;
    box-shadow: none !important;
    background: #ffffff !important;
  }

  @page {
    size: A4;
    margin: 10mm 12mm;
  }

  :root {
    --primary: #000000;
    --secondary: #1e293b;
    --accent: #1d4ed8;
    --text-main: #000000;
    --text-muted: #334155;
    --border: #cbd5e1;
    --accent-light: #f8fafc;
  }

  * {
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }
}
`;

  fs.writeFileSync(CSS_OUTPUT, css, 'utf8');
  console.log('Generated resume.css');
}

// Run compiler
generateMarkdown();
generateHTML();
generateCSS();
console.log('Compile completed successfully!');
