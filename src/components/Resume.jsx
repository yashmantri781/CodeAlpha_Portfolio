import { personalInfo, socialLinks, education } from '../data/portfolioData';

const Resume = ({ onClose }) => {
  const p = personalInfo;
  const edu = education;

  const handlePrint = () => {
    window.print();
  };

  const skillsOrder = [
    { title: 'Programming', list: 'Java, Python, JavaScript, C++, SQL' },
    { title: 'Frontend', list: 'React, Tailwind CSS, HTML5, CSS3' },
    { title: 'Backend', list: 'Node.js, Express.js, Flask' },
    { title: 'Databases', list: 'MySQL, MongoDB, Supabase' },
    { title: 'AI / ML', list: 'YOLOv8, TensorFlow, OpenCV, Keras, NumPy, Pandas' },
    { title: 'Developer Tools', list: 'Git, GitHub, Postman, VS Code, Vercel' },
    { title: 'Core CS', list: 'Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, Software Engineering' }
  ];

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

  const certificationsList = [
    { name: 'Microsoft Career Essentials in Generative AI', issuer: 'Microsoft' },
    { name: 'Introduction to Artificial Intelligence & Deep Learning', issuer: 'Infosys Springboard' },
    { name: 'Responsive Web Development', issuer: 'Infosys Springboard' },
    { name: 'Node.js', issuer: 'Infosys Springboard' },
    { name: 'C Programming', issuer: 'Infosys Springboard' },
    { name: 'Digital Application Fundamentals', issuer: 'FutureSkills Prime' }
  ];

  return (
    <div className="min-h-screen bg-[#020202] text-white pt-24 pb-16 px-4 md:px-8 font-sans transition-all duration-500 relative z-40 print:p-0 print:bg-white print:text-black">
      
      {/* Visual background glows for portfolio dark mode */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-red-600/10 rounded-full blur-[100px] pointer-events-none print:hidden" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-red-500/10 rounded-full blur-[100px] pointer-events-none print:hidden" />

      {/* Screen Control sticky header */}
      <div className="max-w-4xl mx-auto mb-8 flex flex-col sm:flex-row justify-between items-center gap-4 bg-white/5 border border-white/10 p-4 rounded-2xl backdrop-blur-md no-print print:hidden">
        <div className="text-center sm:text-left">
          <h2 className="text-xl font-black uppercase tracking-wider text-white">
            Interactive Resume
          </h2>
          <p className="text-xs text-white/50">
            Click Print to Save as a clean 1-page A4 PDF (Enable background graphics, disable headers/footers)
          </p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={onClose}
            className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 text-sm font-semibold transition-all cursor-pointer flex items-center gap-2"
          >
            <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
            </svg>
            Back to Home
          </button>
          <button 
            onClick={handlePrint}
            className="px-5 py-2.5 rounded-full bg-red-600 hover:bg-red-500 hover:shadow-[0_0_15px_rgba(239,68,68,0.4)] text-sm font-semibold transition-all cursor-pointer flex items-center gap-2"
          >
            <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
              <path d="M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3zm-3 11H8v-5h8v5zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm-1-9H6v4h12V3z"/>
            </svg>
            Print / Save PDF
          </button>
        </div>
      </div>

      {/* RESUME CORE A4 CONTAINER */}
      <div className="max-w-[210mm] min-h-[297mm] mx-auto bg-[#0a0a0a]/80 border border-white/10 rounded-2xl p-8 md:p-12 shadow-[0_25px_60px_rgba(0,0,0,0.8)] print:border-none print:p-0 print:shadow-none print:bg-white print:text-black print:w-full print:min-h-0">
        
        {/* HEADER */}
        <header className="text-center mb-6 pb-4 border-b border-white/10 print:border-black/10">
          <h1 className="text-3xl font-extrabold tracking-tight text-white uppercase mb-1 print:text-black print:text-2xl">
            {p.name}
          </h1>
          <p className="text-xs font-semibold tracking-wider text-red-500 uppercase mb-3 print:text-blue-700">
            ASPIRING SOFTWARE ENGINEER | FULL STACK DEVELOPER
          </p>
          
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-1.5 text-xs text-white/70 print:text-black print:gap-x-6">
            <span className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5 fill-red-500 print:fill-blue-700 print:hidden" viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
              {p.phone}
            </span>
            <span className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5 fill-red-500 print:fill-blue-700 print:hidden" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
              <a href={`mailto:${p.emails.primary}`} className="hover:underline">{p.emails.primary}</a>
            </span>
            <span className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5 fill-red-500 print:fill-blue-700 print:hidden" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
              Chhatrapati Sambhajinagar, India
            </span>
            <span className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5 fill-red-500 print:fill-blue-700 print:hidden" viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
              <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="hover:underline">LinkedIn</a>
            </span>
            <span className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5 fill-red-500 print:fill-blue-700 print:hidden" viewBox="0 0 24 24"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/></svg>
              <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="hover:underline">GitHub</a>
            </span>
          </div>
        </header>

        {/* SUMMARY */}
        <section className="mb-5">
          <div className="flex items-center mb-2">
            <h3 className="text-sm font-bold tracking-wider text-white uppercase pr-3 print:text-black">
              Professional Summary
            </h3>
            <div className="flex-1 h-[1.5px] bg-red-500/20 print:bg-blue-700" />
          </div>
          <p className="text-xs leading-relaxed text-white/80 text-justify print:text-black">
            Information Technology student at Vishwakarma Institute of Technology with hands-on experience developing AI-powered, full-stack, and IoT applications. Skilled in React, Node.js, Python, Flask, MySQL, and Computer Vision with strong foundations in Data Structures, Algorithms, OOP, DBMS, and Operating Systems. Seeking Software Engineering internship opportunities to build scalable software products.
          </p>
        </section>

        {/* EDUCATION */}
        <section className="mb-5">
          <div className="flex items-center mb-2">
            <h3 className="text-sm font-bold tracking-wider text-white uppercase pr-3 print:text-black">
              Education
            </h3>
            <div className="flex-1 h-[1.5px] bg-red-500/20 print:bg-blue-700" />
          </div>
          
          <div className="flex justify-between items-baseline mb-0.5">
            <h4 className="text-xs font-bold text-white print:text-black">
              {edu.institution}
            </h4>
            <span className="text-[10px] font-semibold text-white/50 print:text-black/60">
              Expected May 2028
            </span>
          </div>
          <div className="flex justify-between items-baseline text-xs text-white/70 print:text-black">
            <span className="italic">{edu.degree} ({edu.currentYear})</span>
            <span className="font-bold text-red-500 print:text-blue-700">CGPA: {edu.cgpa} / 10.00</span>
          </div>
          <p className="text-[10px] text-white/40 mt-1 print:text-black/60">
            Key Coursework: Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, Software Engineering
          </p>
        </section>

        {/* TECHNICAL SKILLS */}
        <section className="mb-5">
          <div className="flex items-center mb-2">
            <h3 className="text-sm font-bold tracking-wider text-white uppercase pr-3 print:text-black">
              Technical Skills
            </h3>
            <div className="flex-1 h-[1.5px] bg-red-500/20 print:bg-blue-700" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs">
            {skillsOrder.map(cat => (
              <div key={cat.title} className="text-white/80 print:text-black">
                <strong className="text-white print:text-black">{cat.title}:</strong>{' '}
                <span>{cat.list}</span>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section className="mb-5">
          <div className="flex items-center mb-2">
            <h3 className="text-sm font-bold tracking-wider text-white uppercase pr-3 print:text-black">
              Projects
            </h3>
            <div className="flex-1 h-[1.5px] bg-red-500/20 print:bg-blue-700" />
          </div>

          {projectsData.map(proj => (
            <div key={proj.name} className="mb-4 last:mb-0">
              <div className="flex justify-between items-baseline mb-0.5">
                <div>
                  <span className="text-xs font-bold text-white print:text-black">{proj.name}</span>
                  <span className="text-[10px] font-semibold text-red-500 ml-2 print:text-blue-700">| {proj.tech}</span>
                </div>
              </div>
              <p className="text-[11px] italic text-white/50 mb-1.5 print:text-black/60">{proj.overview}</p>
              <ul className="list-disc ml-5 text-xs text-white/70 space-y-0.5 text-justify print:text-black">
                {proj.features.map((feat, idx) => (
                  <li key={idx}>{feat}</li>
                ))}
              </ul>
              <div className="mt-1.5 text-[11px] bg-white/5 border-l-2 border-red-500 p-2 rounded-r-md print:bg-gray-50 print:border-blue-700 print:text-black">
                <p className="mb-0.5"><strong>Technical Challenge:</strong> {proj.challenge}</p>
                <p><strong>Impact:</strong> {proj.result}</p>
              </div>
            </div>
          ))}
        </section>

        {/* CERTIFICATIONS */}
        <section className="mb-5">
          <div className="flex items-center mb-2">
            <h3 className="text-sm font-bold tracking-wider text-white uppercase pr-3 print:text-black">
              Certifications
            </h3>
            <div className="flex-1 h-[1.5px] bg-red-500/20 print:bg-blue-700" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs">
            {certificationsList.map(c => (
              <div key={c.name} className="text-white/80 print:text-black">
                <strong className="text-white print:text-black">{c.name}</strong>{' '}
                <span className="text-white/50 print:text-black/60">— {c.issuer}</span>
              </div>
            ))}
          </div>
        </section>

        {/* EXTRAS SIDE BY SIDE */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {/* ACHIEVEMENTS */}
          <section className="sm:col-span-2">
            <div className="flex items-center mb-2">
              <h3 className="text-sm font-bold tracking-wider text-white uppercase pr-3 print:text-black">
                Achievements
              </h3>
              <div className="flex-1 h-[1.5px] bg-red-500/20 print:bg-blue-700" />
            </div>
            <ul className="list-disc ml-5 text-xs text-white/70 space-y-0.5 print:text-black">
              <li>Maintained an 8.19 CGPA at Vishwakarma Institute of Technology.</li>
              <li>Developed four end-to-end software projects spanning AI, Full Stack Development, and IoT.</li>
              <li>Active GitHub profile showcasing software engineering projects and continuous learning.</li>
            </ul>
          </section>

          {/* LANGUAGES */}
          <section>
            <div className="flex items-center mb-2">
              <h3 className="text-sm font-bold tracking-wider text-white uppercase pr-3 print:text-black">
                Languages
              </h3>
              <div className="flex-1 h-[1.5px] bg-red-500/20 print:bg-blue-700" />
            </div>
            <ul className="list-disc ml-5 text-xs text-white/70 space-y-0.5 print:text-black">
              <li><strong>English</strong> (Professional Working)</li>
              <li><strong>Hindi</strong> (Full Professional)</li>
              <li><strong>Marathi</strong> (Native / Bilingual)</li>
            </ul>
          </section>
        </div>

      </div>
      
      {/* Styles for print overrides and media rules */}
      <style>{`
        /* Remove any pseudo-elements or markers from subtitle */
        .subtitle,
        p.text-red-500 {
          list-style: none !important;
          list-style-type: none !important;
          display: block !important;
          margin-left: 0 !important;
          padding-left: 0 !important;
        }
        .subtitle::before,
        .subtitle::after,
        p.text-red-500::before,
        p.text-red-500::after {
          content: none !important;
          display: none !important;
        }

        @media print {
          body {
            padding-top: 0 !important;
            background: white !important;
            color: black !important;
          }
          
          .no-print {
            display: none !important;
          }

          svg,
          .contact-item svg,
          .contact-info svg {
            display: none !important;
          }
          
          @page {
            size: A4;
            margin: 10mm 12mm !important;
          }

          :root {
            --primary: #000000;
            --secondary: #111111;
            --accent: #1d4ed8;
            --text-main: #000000;
            --text-muted: #333333;
            --border: #cccccc;
          }

          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            color-adjust: exact !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Resume;
