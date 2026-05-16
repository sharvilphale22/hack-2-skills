import { useState, useMemo, useCallback, useRef, useEffect } from 'react';
import './GlobalSearch.css';

/* ─── Centralised data that mirrors every section ─── */
const searchableData = [
  // ── Qualifications ──
  { section: 'Qualifications', sectionId: 'qualifications', icon: '🎓', title: 'Ph.D. (Electronics and Telecommunication)', subtitle: "SNDT Women's University, Mumbai", detail: 'Doctoral research in Electronics and Telecommunication Engineering.' },
  { section: 'Qualifications', sectionId: 'qualifications', icon: '🎓', title: 'M.E. (Electronics Engineering)', subtitle: 'Dr. BAMU, Aurangabad', detail: 'Specialization in Electronics with emphasis on digital systems.' },
  { section: 'Qualifications', sectionId: 'qualifications', icon: '🎓', title: 'B.E. (Electronics Engineering)', subtitle: 'Dr. BAMU, Aurangabad', detail: 'Foundation in Electronics & Telecommunication Engineering.' },
  { section: 'Qualifications', sectionId: 'qualifications', icon: '📜', title: 'Diploma in Business Management', subtitle: 'Recognized Institution', detail: 'Business administration, management principles, and organizational leadership.' },
  { section: 'Qualifications', sectionId: 'qualifications', icon: '📜', title: 'Diploma in Information and Software Management', subtitle: 'Recognized Institution', detail: 'Information systems, software management, and IT project coordination.' },

  // ── Experience ──
  { section: 'Experience', sectionId: 'qualifications', icon: '💼', title: 'Professor & Head of Department', subtitle: 'SITRC, Nashik • 2022 – Present', detail: 'Leading the E&TC department, mentoring faculty and students.' },
  { section: 'Experience', sectionId: 'qualifications', icon: '💼', title: 'Associate Professor', subtitle: 'SITRC, Nashik • 2016 – 2022', detail: 'Teaching UG/PG courses, supervising research projects.' },
  { section: 'Experience', sectionId: 'qualifications', icon: '💼', title: 'Assistant Professor', subtitle: "KCE's College of Engineering, Jalgaon • 2008 – 2016", detail: 'Courses on Electronics, Signal Processing, and Embedded Systems.' },
  { section: 'Experience', sectionId: 'qualifications', icon: '🏭', title: 'Industry Experience', subtitle: 'Various Organizations • 3.5 Years', detail: 'Electronics manufacturing, system design, and project management.' },

  // ── Awards ──
  { section: 'Awards', sectionId: 'awards', icon: '🏆', title: 'Women Technologist of The Year', subtitle: 'IEEE India Council • 2022', detail: 'Outstanding contributions to technology, innovation, and women empowerment.' },
  { section: 'Awards', sectionId: 'awards', icon: '🎓', title: 'Best Outstanding Educator of the Year', subtitle: 'National Level • 2020', detail: 'Exemplary teaching methods and student mentorship.' },
  { section: 'Awards', sectionId: 'awards', icon: '🌾', title: 'Krushi Mauli Award', subtitle: 'Agricultural Innovation • 2020', detail: 'Contributions to agricultural technology and IoT-based precision farming.' },
  { section: 'Awards', sectionId: 'awards', icon: '🌟', title: 'Women Achiever Award in Education', subtitle: 'National Recognition • 2016', detail: 'Excellence in academics, research leadership, and women empowerment.' },
  { section: 'Awards', sectionId: 'awards', icon: '📄', title: 'Best Paper Award — IEEE Conference', subtitle: 'IEEE Bombay Section • 2021', detail: 'Outstanding research paper at the IEEE Bombay Section Signature Conference.' },
  { section: 'Awards', sectionId: 'awards', icon: '🏅', title: 'IEEE Senior Member Elevation', subtitle: 'IEEE • 2021', detail: 'Significant contributions to the profession over an extended period.' },
  { section: 'Awards', sectionId: 'awards', icon: '👩‍🏫', title: 'Best Faculty Award', subtitle: 'Sandip Foundation • 2019', detail: 'Outstanding academic contributions, research, and student guidance.' },
  { section: 'Awards', sectionId: 'awards', icon: '🔬', title: 'Research Excellence Award', subtitle: 'State-Level • 2018', detail: 'Prolific research output and innovative project contributions.' },
  { section: 'Awards', sectionId: 'awards', icon: '💡', title: 'Best Innovation Award', subtitle: 'University-Level • 2017', detail: 'Innovative IoT-based project solutions.' },
  { section: 'Awards', sectionId: 'awards', icon: '🎗️', title: 'Outstanding Contribution to ISTE', subtitle: 'ISTE • 2019', detail: 'Sustained and impactful contributions to ISTE chapter activities.' },

  // ── Patents ──
  { section: 'Patents', sectionId: 'patents', icon: '🔧', title: 'Speaking Aid for Dumb Using Speech Synthesizer', subtitle: 'Published • 2021', detail: 'Assistive device converting gestures and text into synthesized speech.' },
  { section: 'Patents', sectionId: 'patents', icon: '🤖', title: 'Hand Gesture Controlled Robotic Arm', subtitle: 'Published • 2020', detail: 'Robotic arm controlled through real-time hand gesture recognition.' },
  { section: 'Patents', sectionId: 'patents', icon: '🥛', title: 'Milk Analyzer', subtitle: 'Published • 2020', detail: 'IoT-enabled real-time analysis and quality testing of milk.' },
  { section: 'Patents', sectionId: 'patents', icon: '🛣️', title: 'Smart Flexible Pavement Deflectometer', subtitle: 'Published • 2021', detail: 'Automated road quality assessment using embedded sensors and IoT.' },
  { section: 'Patents', sectionId: 'patents', icon: '🌾', title: 'IoT Based Smart Agriculture Monitoring System', subtitle: 'Published • 2022', detail: 'Smart farming with sensor networks for precision agriculture.' },
  { section: 'Patents', sectionId: 'patents', icon: '🚗', title: 'Tire Pressure Monitoring System Using IoT', subtitle: 'Granted • 2021', detail: 'Real-time tire pressure and temperature monitoring with IoT.' },
  { section: 'Patents', sectionId: 'patents', icon: '💳', title: 'Cashless Vending Machine', subtitle: 'Published • 2022', detail: 'IoT-enabled vending machine with digital payment integration.' },
  { section: 'Patents', sectionId: 'patents', icon: '🪞', title: 'Smart Mirror Using ARM Processor', subtitle: 'Published • 2019', detail: 'Interactive smart mirror with ARM-based processing.' },
  { section: 'Patents', sectionId: 'patents', icon: '🆔', title: 'Smart KYC System Using CNN', subtitle: 'Published • 2022', detail: 'Automated KYC using CNNs for facial recognition and document validation.' },

  // ── Research Areas ──
  { section: 'Research', sectionId: 'research', icon: '📡', title: 'Internet of Things (IoT)', subtitle: 'Sensor Networks, Smart Agriculture, Industrial IoT', detail: 'Designing connected systems for smart agriculture, healthcare, and automation.' },
  { section: 'Research', sectionId: 'research', icon: '🔧', title: 'Embedded Systems', subtitle: 'ARM Processors, Microcontrollers, Real-Time Systems', detail: 'ARM-based processing, microcontroller design, and real-time embedded applications.' },
  { section: 'Research', sectionId: 'research', icon: '📊', title: 'Signal Processing', subtitle: 'Digital Filters, Image Processing, Pattern Recognition', detail: 'Advanced digital signal processing for communication and image analysis.' },
  { section: 'Research', sectionId: 'research', icon: '👩‍💼', title: 'Women Entrepreneurship', subtitle: 'Empowerment, Skill Development, Innovation', detail: 'Technology-enabled entrepreneurship programs and community impact.' },

  // ── Publications ──
  { section: 'Publications', sectionId: 'publications', icon: '📰', title: 'IoT Based Drone for Precision Farming', subtitle: 'International Journal — IoT & Smart Agriculture • 2023', detail: 'Journal publication on IoT-driven drone applications.' },
  { section: 'Publications', sectionId: 'publications', icon: '📰', title: 'Smart KYC System using CNN', subtitle: 'International Conference on Deep Learning & AI • 2022', detail: 'Conference paper on CNN-based KYC automation.' },
  { section: 'Publications', sectionId: 'publications', icon: '📰', title: 'Smart Mirror using ARM Processor', subtitle: 'International Journal — Embedded Systems • 2022', detail: 'Journal paper on ARM-based smart mirror design.' },
  { section: 'Publications', sectionId: 'publications', icon: '📰', title: 'Tire Pressure Monitoring System using IoT', subtitle: 'IEEE Conference Proceedings • 2021', detail: 'IEEE conference paper on IoT-enabled TPMS.' },
  { section: 'Publications', sectionId: 'publications', icon: '📰', title: 'IoT-Based Smart Agriculture Monitoring', subtitle: 'International Journal of Advanced Research • 2021', detail: 'Journal paper on smart agriculture monitoring and control.' },
  { section: 'Publications', sectionId: 'publications', icon: '📰', title: 'Hand Gesture Recognition for Robotic Arm Control', subtitle: 'National Conference on Emerging Trends • 2020', detail: 'Conference paper on gesture-based robotic arm control.' },
  { section: 'Publications', sectionId: 'publications', icon: '📰', title: 'Automated Milk Quality Analysis Using Sensor Fusion', subtitle: 'International Journal of Sensor Networks • 2020', detail: 'Journal paper on sensor fusion for milk analysis.' },
  { section: 'Publications', sectionId: 'publications', icon: '📰', title: 'Speech Synthesis System for Assistive Communication', subtitle: 'IEEE International Conference on Signal Processing • 2019', detail: 'IEEE conference paper on assistive speech synthesis.' },

  // ── Workshops ──
  { section: 'Workshops', sectionId: 'workshops', icon: '🎤', title: 'FDP on IoT & Embedded Systems', subtitle: 'Resource Person • March 2023 • 60+ participants', detail: 'IoT architectures, sensor integration, ARM-based embedded systems.' },
  { section: 'Workshops', sectionId: 'workshops', icon: '🎤', title: 'Workshop on Arduino & Raspberry Pi', subtitle: 'Organizer & Speaker • January 2023 • 80+ participants', detail: 'Arduino programming, Raspberry Pi setup, IoT prototypes.' },
  { section: 'Workshops', sectionId: 'workshops', icon: '🎤', title: 'Seminar on Women Entrepreneurship in Technology', subtitle: 'Keynote Speaker • September 2022 • 120+ participants', detail: 'Women empowerment through technology-enabled entrepreneurship.' },
  { section: 'Workshops', sectionId: 'workshops', icon: '🎤', title: 'Research Methodology & Paper Writing Workshop', subtitle: 'Resource Person • July 2022 • 45+ participants', detail: 'Research design, literature review, and academic writing.' },
  { section: 'Workshops', sectionId: 'workshops', icon: '🎤', title: 'Smart Agriculture Using IoT Training', subtitle: 'Co-organizer • February 2022 • 50+ participants', detail: 'Sensor-based agriculture monitoring and drone applications.' },
];

export default function GlobalSearch() {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const wrapRef = useRef(null);
  const inputRef = useRef(null);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const lowerQ = query.toLowerCase();
    return searchableData.filter(
      (item) =>
        item.title.toLowerCase().includes(lowerQ) ||
        item.subtitle.toLowerCase().includes(lowerQ) ||
        item.detail.toLowerCase().includes(lowerQ) ||
        item.section.toLowerCase().includes(lowerQ)
    );
  }, [query]);

  /* Group results by section */
  const groupedResults = useMemo(() => {
    const groups = {};
    results.forEach((item) => {
      if (!groups[item.section]) groups[item.section] = [];
      groups[item.section].push(item);
    });
    return groups;
  }, [results]);

  /* Close dropdown on outside click */
  useEffect(() => {
    const handler = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleChange = useCallback((e) => {
    const value = e.target.value;
    setQuery(value);
    setIsOpen(value.trim().length > 0);
  }, []);

  const handleClear = useCallback(() => {
    setQuery('');
    setIsOpen(false);
    inputRef.current?.focus();
  }, []);

  const handleResultClick = useCallback((sectionId) => {
    setIsOpen(false);
    setQuery('');
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className={`gsearch ${isFocused ? 'gsearch--focused' : ''}`} ref={wrapRef}>
      <div className="gsearch__input-wrap">
        <svg className="gsearch__icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          ref={inputRef}
          type="text"
          className="gsearch__input"
          placeholder="Search portfolio..."
          value={query}
          onChange={handleChange}
          onFocus={() => { setIsFocused(true); if (query.trim()) setIsOpen(true); }}
          onBlur={() => setIsFocused(false)}
          id="global-search-input"
          aria-label="Search entire portfolio"
          autoComplete="off"
        />
        {query && (
          <button className="gsearch__clear" onClick={handleClear} aria-label="Clear search" type="button">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        )}
      </div>

      {/* Dropdown Results */}
      {isOpen && (
        <div className="gsearch__dropdown">
          {results.length > 0 ? (
            <>
              <div className="gsearch__count">
                <strong>{results.length}</strong> result{results.length !== 1 ? 's' : ''} found
              </div>
              {Object.entries(groupedResults).map(([section, items]) => (
                <div key={section} className="gsearch__group">
                  <div className="gsearch__group-header">{section}</div>
                  {items.map((item, i) => (
                    <button
                      key={`${section}-${i}`}
                      className="gsearch__result"
                      onClick={() => handleResultClick(item.sectionId)}
                      type="button"
                    >
                      <span className="gsearch__result-icon">{item.icon}</span>
                      <div className="gsearch__result-body">
                        <span className="gsearch__result-title">{item.title}</span>
                        <span className="gsearch__result-sub">{item.subtitle}</span>
                      </div>
                      <svg className="gsearch__result-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </button>
                  ))}
                </div>
              ))}
            </>
          ) : (
            <div className="gsearch__empty">
              <p>No results for "<strong>{query}</strong>"</p>
              <span>Try searching for awards, patents, IoT, IEEE, Ph.D., etc.</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
