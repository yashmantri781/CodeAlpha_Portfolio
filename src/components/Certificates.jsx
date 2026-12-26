import { useState, useEffect } from 'react';
import { certificates } from '../data/portfolioData';

const IbmLogo = () => (
  <svg className="h-5 w-auto text-white" viewBox="0 0 84 34" fill="currentColor" aria-hidden="true">
    <text x="0" y="27" fontFamily="Georgia, serif" fontWeight="900" fontSize="30" letterSpacing="2">
      IBM
    </text>
  </svg>
);

const CourseraLogo = () => (
  <svg className="h-5 w-auto text-[#0056D2]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10c4.07 0 7.57-2.432 9.13-5.925l-3.79-1.693A5.86 5.86 0 0 1 12 17.857 5.857 5.857 0 1 1 12 6.143a5.86 5.86 0 0 1 5.34 3.475l3.79-1.693C19.57 4.432 16.07 2 12 2z" />
  </svg>
);

const BrandMark = ({ brand }) => {
  if (brand === 'ibm') return <IbmLogo />;
  if (brand === 'hkust') {
    return (
      <span className="text-xs font-black tracking-widest text-amber-300 uppercase">
        HKUST
      </span>
    );
  }
  if (brand === 'duke') {
    return (
      <span className="text-xs font-black tracking-widest text-blue-300 uppercase">
        DUKE
      </span>
    );
  }
  return <CourseraLogo />;
};

const BrandBadge = ({ brand, provider, platform }) => (
  <div className="flex items-center gap-3 min-w-0">
    <div className="flex items-center justify-center px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 shrink-0">
      <BrandMark brand={brand} />
    </div>
    <div className="flex flex-col min-w-0">
      <span className="text-white font-bold text-xs md:text-sm leading-tight truncate">{provider}</span>
      {platform && platform !== provider && (
        <span className="text-white/50 text-[11px] font-medium">via {platform}</span>
      )}
    </div>
  </div>
);

const FeaturedCertificateCard = ({ cert, onSelect, aosDelay }) => {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect(cert);
    }
  };

  return (
    <div
      data-aos="fade-up"
      data-aos-delay={aosDelay}
      role="button"
      tabIndex={0}
      onClick={() => onSelect(cert)}
      onKeyDown={handleKeyDown}
      className="group relative rounded-3xl p-[1px] bg-gradient-to-br from-white/25 via-white/10 to-black/40 hover:from-white hover:via-red-200/40 hover:to-white/30 transition-all duration-500 cursor-pointer focus:outline-none focus:ring-2 focus:ring-white h-full"
    >
      <div className="bg-[#0d0d0d]/95 backdrop-blur-md rounded-3xl p-6 md:p-7 h-full flex flex-col justify-between gap-6 group-hover:bg-[#111111] transition-colors duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
        <div>
          {/* Top row: Brand & Type */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <BrandBadge brand={cert.brand} provider={cert.provider} platform={cert.platform} />
            <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#ff2a2a]/15 text-red-300 border border-[#ff2a2a]/30 shrink-0">
              {cert.type}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-white text-lg md:text-xl font-black tracking-tight leading-snug mb-4 group-hover:text-red-400 transition-colors duration-300">
            {cert.title}
          </h3>

          {/* Metadata pills */}
          <div className="flex flex-wrap gap-2 text-xs font-semibold text-white/70">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
              <svg className="w-3.5 h-3.5 text-red-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Issued {cert.issueDate}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
              <svg className="w-3.5 h-3.5 text-red-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              {cert.coursesCompleted} Courses
            </span>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs md:text-sm font-bold text-white group-hover:text-red-400 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            View Certificate
          </span>

          <a
            href={cert.verificationUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white hover:text-black text-white text-xs font-bold border border-white/15 transition-all duration-300"
          >
            Verify Credential
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
};

const FinTechCourseCard = ({ course, parentTitle, onSelect }) => (
  <div className="p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-red-400/50 transition-all duration-300 flex flex-col justify-between gap-3 group">
    <div>
      <h4 className="text-white text-sm font-bold leading-snug mb-1.5 group-hover:text-red-300 transition-colors">
        {course.title}
      </h4>
      <p className="text-white/60 text-xs font-medium">{course.institution}</p>
      <p className="text-white/40 text-[11px] font-mono mt-1">Issued {course.issueDate}</p>
    </div>

    <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
      <button
        type="button"
        onClick={() =>
          onSelect({
            id: course.id,
            title: course.title,
            parentTitle,
            provider: course.institution,
            platform: 'Coursera',
            type: 'Course Certificate',
            issueDate: course.issueDate,
            verificationUrl: course.verificationUrl,
            pdfUrl: course.pdfUrl,
            pdfFileName: course.pdfFileName,
          })
        }
        className="inline-flex items-center gap-1.5 text-xs font-bold text-white hover:text-red-400 transition-colors cursor-pointer"
      >
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
        View Certificate
      </button>

      <div className="flex items-center gap-2">
        <a
          href={course.verificationUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white hover:text-black text-white text-[11px] font-bold transition-colors"
        >
          Verify
        </a>
        <a
          href={encodeURI(course.pdfUrl)}
          download={course.pdfFileName}
          aria-label={`Download ${course.title} PDF`}
          className="p-1.5 rounded-full bg-white/10 hover:bg-[#ff2a2a] text-white transition-colors"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </a>
      </div>
    </div>
  </div>
);

const CertificateCard = ({ cert, aosDelay }) => (
  <div
    data-aos="zoom-in"
    data-aos-delay={aosDelay}
    className="bg-black/25 backdrop-blur-sm rounded-2xl p-5 border border-white/10 hover:border-white/25 hover:scale-[1.03] hover:shadow-[0_15px_40px_rgba(0,0,0,0.3)] transition-all duration-500 cursor-default group"
  >
    <div className="flex items-start gap-4">
      <span className="text-2xl mt-0.5 group-hover:scale-110 transition-transform duration-300">{cert.icon}</span>
      <div>
        <h3 className="text-white font-bold text-sm md:text-base leading-tight mb-1">
          {cert.name}
        </h3>
        <p className="text-white/60 text-xs font-semibold uppercase tracking-wider">
          {cert.issuer}
        </p>
      </div>
    </div>
  </div>
);

const CertificatePreviewModal = ({ cert, onClose }) => {
  const [pdfAvailable, setPdfAvailable] = useState(true);
  const encodedPdfUrl = encodeURI(cert.pdfUrl);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  useEffect(() => {
    let cancelled = false;

    fetch(encodedPdfUrl, { method: 'HEAD' })
      .then((res) => {
        if (cancelled) return;
        const contentType = res.headers.get('content-type') || '';
        setPdfAvailable(res.ok && contentType.includes('pdf'));
      })
      .catch(() => {
        if (!cancelled) setPdfAvailable(false);
      });

    return () => {
      cancelled = true;
    };
  }, [encodedPdfUrl]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-black/85 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="bg-[#0d0d0d] border border-white/15 rounded-3xl w-full max-w-5xl h-[90vh] flex flex-col overflow-hidden shadow-[0_25px_80px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-5 md:p-6 border-b border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-[#111111]">
          <div className="pr-8 lg:pr-0">
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="text-[11px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-[#ff2a2a]/20 text-red-300 border border-[#ff2a2a]/30">
                {cert.type}
              </span>
              <span className="text-xs font-semibold text-white/60">
                {cert.provider}
                {cert.platform && cert.platform !== cert.provider ? ` · ${cert.platform}` : ''}
                {cert.issueDate ? ` · Issued ${cert.issueDate}` : ''}
              </span>
            </div>
            <h3 id="cert-modal-title" className="text-white text-lg md:text-xl font-black tracking-tight">
              {cert.title}
            </h3>
            {cert.parentTitle && (
              <p className="text-white/50 text-xs mt-1">
                Part of {cert.parentTitle}
              </p>
            )}
          </div>

          {/* Modal Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={encodedPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/15 transition-all"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              View Full Certificate
            </a>

            {cert.verificationUrl && (
              <a
                href={cert.verificationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#ff2a2a] hover:bg-red-600 text-white text-xs font-bold transition-all shadow-[0_0_20px_rgba(255,42,42,0.3)]"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Verify Credential
              </a>
            )}

            <a
              href={encodedPdfUrl}
              download={cert.pdfFileName}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-black hover:bg-gray-200 text-xs font-bold transition-all"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close certificate preview"
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-all cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Modal Body: Embedded PDF Viewer */}
        <div className="flex-1 bg-[#080808] p-3 md:p-5 overflow-hidden flex flex-col">
          {pdfAvailable ? (
            <iframe
              src={`${encodedPdfUrl}#view=FitH`}
              title={`${cert.title} PDF Preview`}
              className="w-full h-full rounded-2xl border border-white/10 bg-[#141414]"
            />
          ) : (
            <div className="w-full h-full rounded-2xl border border-white/10 bg-[#141414] flex flex-col items-center justify-center p-6 text-center gap-4">
              <svg className="w-12 h-12 text-red-400/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <h4 className="text-white font-bold text-lg">Certificate PDF Unavailable</h4>
              <p className="text-white/60 text-sm max-w-md">
                Could not load <code className="text-red-300 bg-white/5 px-2 py-0.5 rounded">{cert.pdfUrl}</code>. You can still verify this credential on Coursera using the button above.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const Certificates = () => {
  const [selectedCert, setSelectedCert] = useState(null);
  const [showIbmCourses, setShowIbmCourses] = useState(false);
  const [showFintechCourses, setShowFintechCourses] = useState(false);

  const ibmParentCert = certificates.professional.find((c) => c.id === 'ibm-full-stack');

  const handleSelectIbmCourse = (courseTitle) => {
    if (!ibmParentCert) return;
    setSelectedCert({
      id: `${ibmParentCert.id}-${courseTitle}`,
      title: courseTitle,
      parentTitle: ibmParentCert.title,
      provider: ibmParentCert.provider,
      platform: ibmParentCert.platform,
      type: 'Course Certificate',
      issueDate: ibmParentCert.issueDate,
      verificationUrl: ibmParentCert.verificationUrl,
      pdfUrl: ibmParentCert.pdfUrl,
      pdfFileName: ibmParentCert.pdfFileName,
    });
  };

  return (
    <section id="certificates" className="bg-[#ff2a2a] pt-20 pb-28 px-6 md:px-12 w-full relative overflow-hidden font-sans">

      {/* Torn paper divider at top (transition from dark Projects section) */}
      <div className="absolute top-0 left-0 w-full pointer-events-none z-10 transform -translate-y-[1px] rotate-180">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20 fill-[#0a0a0a]">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z"></path>
        </svg>
      </div>

      <div className="max-w-6xl mx-auto relative z-20">
        {/* Header */}
        <div data-aos="fade-up" className="mb-12 md:mb-16 text-center">
          <div className="inline-block border border-black/20 rounded-full px-5 py-1.5 text-xs uppercase tracking-widest text-black font-black mb-5 bg-white/25 backdrop-blur-sm">
            Verified Credentials
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-black mb-4 tracking-tight">
            Certifications
          </h2>
          <p className="text-red-100 text-base md:text-lg font-semibold max-w-2xl mx-auto">
            Professional certificates and university specializations across Full Stack Engineering, FinTech, and Decentralized Finance. Click any credential to preview the official PDF or verify on Coursera.
          </p>
        </div>

        {/* Featured Professional & Specialization Certificates */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {certificates.professional.map((cert, index) => (
            <FeaturedCertificateCard
              key={cert.id}
              cert={cert}
              onSelect={setSelectedCert}
              aosDelay={String((index + 1) * 100)}
            />
          ))}
        </div>

        {/* Expandable Course Certificate Drawers */}
        <div className="flex flex-col gap-5 mb-14">
          {/* Drawer 1: IBM Individual Course Certificates */}
          <div data-aos="fade-up" className="bg-[#0d0d0d]/95 border border-white/15 rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
            <button
              type="button"
              onClick={() => setShowIbmCourses((prev) => !prev)}
              aria-expanded={showIbmCourses}
              className="w-full px-6 md:px-8 py-5 flex items-center justify-between gap-4 text-left hover:bg-white/5 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="hidden sm:flex items-center justify-center px-3 py-1.5 rounded-xl bg-white/5 border border-white/10">
                  <IbmLogo />
                </div>
                <div>
                  <h3 className="text-white font-black text-base md:text-lg tracking-tight">
                    Explore Individual Course Certificates
                  </h3>
                  <p className="text-white/55 text-xs md:text-sm font-medium">
                    15 completed courses from the IBM Full Stack Software Developer Professional Certificate
                  </p>
                </div>
              </div>
              <span className="shrink-0 w-9 h-9 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-white">
                <svg
                  className={`w-4 h-4 transform transition-transform duration-300 ${showIbmCourses ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                </svg>
              </span>
            </button>

            {showIbmCourses && (
              <div className="px-6 md:px-8 pb-6 md:pb-8 pt-2 border-t border-white/10">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-4">
                  {certificates.ibmCourses.map((course, index) => (
                    <button
                      key={course}
                      type="button"
                      onClick={() => handleSelectIbmCourse(course)}
                      className="text-left p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-red-400/50 transition-all duration-300 group flex items-start gap-3 cursor-pointer"
                    >
                      <span className="text-xs font-mono font-bold text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-2 py-1 shrink-0">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-sm font-bold leading-snug group-hover:text-red-300 transition-colors">
                          {course}
                        </p>
                        <span className="inline-flex items-center gap-1 text-[11px] text-white/45 group-hover:text-white/80 mt-1.5 font-medium">
                          Preview IBM PDF
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Drawer 2: FinTech & DeFi Individual Course Certificates */}
          <div data-aos="fade-up" className="bg-[#0d0d0d]/95 border border-white/15 rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
            <button
              type="button"
              onClick={() => setShowFintechCourses((prev) => !prev)}
              aria-expanded={showFintechCourses}
              className="w-full px-6 md:px-8 py-5 flex items-center justify-between gap-4 text-left hover:bg-white/5 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="hidden sm:flex items-center justify-center px-3 py-1.5 rounded-xl bg-white/5 border border-white/10">
                  <CourseraLogo />
                </div>
                <div>
                  <h3 className="text-white font-black text-base md:text-lg tracking-tight">
                    Explore FinTech &amp; DeFi Course Certificates
                  </h3>
                  <p className="text-white/55 text-xs md:text-sm font-medium">
                    9 individual university course certificates from HKUST &amp; Duke University
                  </p>
                </div>
              </div>
              <span className="shrink-0 w-9 h-9 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-white">
                <svg
                  className={`w-4 h-4 transform transition-transform duration-300 ${showFintechCourses ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                </svg>
              </span>
            </button>

            {showFintechCourses && (
              <div className="px-6 md:px-8 pb-6 md:pb-8 pt-4 border-t border-white/10 space-y-8">
                {/* HKUST FinTech Specialization Courses */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <h4 className="text-amber-300 text-xs font-black uppercase tracking-widest">
                      FinTech: Finance Industry Transformation and Regulation · HKUST (4 Courses)
                    </h4>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {certificates.fintechCourses.hkust.map((course) => (
                      <FinTechCourseCard
                        key={course.id}
                        course={course}
                        parentTitle="FinTech: Finance Industry Transformation and Regulation"
                        onSelect={setSelectedCert}
                      />
                    ))}
                  </div>
                </div>

                {/* Duke DeFi Specialization Courses */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <h4 className="text-blue-300 text-xs font-black uppercase tracking-widest">
                      Decentralized Finance (DeFi): The Future of Finance · Duke University (4 Courses)
                    </h4>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {certificates.fintechCourses.defi.map((course) => (
                      <FinTechCourseCard
                        key={course.id}
                        course={course}
                        parentTitle="Decentralized Finance (DeFi): The Future of Finance"
                        onSelect={setSelectedCert}
                      />
                    ))}
                  </div>
                </div>

                {/* Standalone Duke Course: FinTech Law and Policy */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <h4 className="text-white/75 text-xs font-black uppercase tracking-widest">
                      Additional FinTech Coursework · Duke University School of Law
                    </h4>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {certificates.fintechCourses.standalone.map((course) => (
                      <FinTechCourseCard
                        key={course.id}
                        course={course}
                        parentTitle={null}
                        onSelect={setSelectedCert}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Additional Certifications Grid */}
        <div>
          <h3 data-aos="fade-up" className="text-black/80 text-xs font-black uppercase tracking-[0.2em] text-center mb-6">
            Additional Certifications
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {certificates.featured.map((cert, index) => (
              <CertificateCard
                key={cert.name}
                cert={cert}
                aosDelay={String((index + 1) * 75)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Decorative stars (matching About section) */}
      <div className="absolute top-16 left-6 md:left-16 text-black opacity-20 animate-pulse">
        <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>
      <div className="absolute bottom-20 right-8 md:right-24 text-black opacity-20 animate-pulse" style={{ animationDelay: '1.5s' }}>
        <svg className="w-14 h-14" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>

      {/* Certificate Preview Modal */}
      {selectedCert && (
        <CertificatePreviewModal
          key={selectedCert.id}
          cert={selectedCert}
          onClose={() => setSelectedCert(null)}
        />
      )}
    </section>
  );
};

export default Certificates;
