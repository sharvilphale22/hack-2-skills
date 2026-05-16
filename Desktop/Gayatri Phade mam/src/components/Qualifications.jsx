import { useState, useMemo, useCallback } from 'react';
import SearchFilter, { EmptyState } from './SearchFilter';
import './Qualifications.css';

const education = [
  {
    degree: 'Ph.D. (Electronics and Telecommunication)',
    institution: "SNDT Women's University, Mumbai",
    year: 'Completed',
    description: 'Doctoral research in Electronics and Telecommunication Engineering with focus on signal processing and IoT applications.',
  },
  {
    degree: 'M.E. (Electronics Engineering)',
    institution: 'Dr. BAMU, Aurangabad',
    year: 'Post Graduate',
    description: 'Specialization in Electronics with emphasis on digital systems and embedded technologies.',
  },
  {
    degree: 'B.E. (Electronics Engineering)',
    institution: 'Dr. BAMU, Aurangabad',
    year: 'Under Graduate',
    description: 'Foundation in Electronics & Telecommunication Engineering.',
  },
  {
    degree: 'Diploma in Business Management',
    institution: 'Recognized Institution',
    year: 'Diploma',
    description: 'Professional diploma covering business administration, management principles, and organizational leadership.',
  },
  {
    degree: 'Diploma in Information and Software Management',
    institution: 'Recognized Institution',
    year: 'Diploma',
    description: 'Specialized diploma in information systems, software management practices, and IT project coordination.',
  },
];

const experience = [
  {
    role: 'Professor & Head of Department',
    institution: 'Sandip Institute of Technology & Research Centre (SITRC), Nashik',
    year: '2022 – Present',
    description: 'Leading the E&TC department, mentoring faculty and students, driving research initiatives, and managing academic operations.',
  },
  {
    role: 'Associate Professor',
    institution: 'SITRC, Nashik',
    year: '2016 – 2022',
    description: 'Teaching undergraduate and postgraduate courses, supervising research projects, and contributing to curriculum development.',
  },
  {
    role: 'Assistant Professor',
    institution: "KCE's College of Engineering, Jalgaon",
    year: '2008 – 2016',
    description: 'Delivered courses on Electronics, Signal Processing, and Embedded Systems. Mentored students in projects and competitions.',
  },
  {
    role: 'Industry Experience',
    institution: 'Various Organizations',
    year: '3.5 Years',
    description: 'Gained hands-on industrial experience in electronics manufacturing, system design, and project management before transitioning to academia.',
  },
];

export default function Qualifications() {
  const [searchQuery, setSearchQuery] = useState('');

  const handleFilterChange = useCallback((query) => {
    setSearchQuery(query);
  }, []);

  const allItems = useMemo(() => [
    ...education.map((item) => ({ ...item, type: 'education', searchText: `${item.degree} ${item.institution} ${item.year} ${item.description}` })),
    ...experience.map((item) => ({ ...item, type: 'experience', searchText: `${item.role} ${item.institution} ${item.year} ${item.description}` })),
  ], []);

  const filteredEducation = useMemo(() => {
    if (!searchQuery.trim()) return education;
    const lowerQuery = searchQuery.toLowerCase();
    return education.filter(
      (item) =>
        item.degree.toLowerCase().includes(lowerQuery) ||
        item.institution.toLowerCase().includes(lowerQuery) ||
        item.year.toLowerCase().includes(lowerQuery) ||
        item.description.toLowerCase().includes(lowerQuery)
    );
  }, [searchQuery]);

  const filteredExperience = useMemo(() => {
    if (!searchQuery.trim()) return experience;
    const lowerQuery = searchQuery.toLowerCase();
    return experience.filter(
      (item) =>
        item.role.toLowerCase().includes(lowerQuery) ||
        item.institution.toLowerCase().includes(lowerQuery) ||
        item.year.toLowerCase().includes(lowerQuery) ||
        item.description.toLowerCase().includes(lowerQuery)
    );
  }, [searchQuery]);

  const totalFiltered = filteredEducation.length + filteredExperience.length;
  const hasResults = totalFiltered > 0;

  return (
    <section className="qualifications section-padding section-alt" id="qualifications">
      <div className="container">
        <div className="accent-line"></div>
        <h2 className="section-title">Qualifications & Experience</h2>
        <p className="section-subtitle">My academic credentials and professional journey</p>

        <SearchFilter
          placeholder="Search qualifications — try 'Ph.D.', 'SITRC', 'Professor'..."
          onFilterChange={handleFilterChange}
          resultCount={totalFiltered}
          totalCount={allItems.length}
        />

        {hasResults ? (
          <div className="qual__grid">
            {/* Education Timeline */}
            {filteredEducation.length > 0 && (
              <div className="qual__column">
                <h3 className="qual__heading">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                    <path d="M6 12v5c3 3 9 3 12 0v-5"/>
                  </svg>
                  Education
                </h3>
                <div className="timeline">
                  {filteredEducation.map((item, i) => (
                    <div key={i} className="timeline__item">
                      <div className="timeline__dot"></div>
                      <div className="timeline__content">
                        <h4 className="timeline__title">{item.degree}</h4>
                        <p className="timeline__place">{item.institution}</p>
                        <span className="timeline__year">{item.year}</span>
                        <p className="timeline__desc">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Experience Timeline */}
            {filteredExperience.length > 0 && (
              <div className="qual__column">
                <h3 className="qual__heading">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
                  </svg>
                  Experience
                </h3>
                <div className="timeline">
                  {filteredExperience.map((item, i) => (
                    <div key={i} className="timeline__item">
                      <div className="timeline__dot"></div>
                      <div className="timeline__content">
                        <h4 className="timeline__title">{item.role}</h4>
                        <p className="timeline__place">{item.institution}</p>
                        <span className="timeline__year">{item.year}</span>
                        <p className="timeline__desc">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <EmptyState query={searchQuery} />
        )}
      </div>
    </section>
  );
}
