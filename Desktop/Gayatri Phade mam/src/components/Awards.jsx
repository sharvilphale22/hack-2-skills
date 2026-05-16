import { useState, useMemo, useCallback } from 'react';
import SearchFilter, { EmptyState } from './SearchFilter';
import './Awards.css';

const awards = [
  {
    title: 'Women Technologist of The Year',
    org: 'IEEE India Council',
    year: '2022',
    description: 'Recognized for outstanding contributions to technology, innovation, and women empowerment in the engineering domain.',
    icon: '🏆',
  },
  {
    title: 'Best Outstanding Educator of the Year',
    org: 'National Level Recognition',
    year: '2020',
    description: 'Honored for exemplary teaching methods, student mentorship, and curriculum development excellence.',
    icon: '🎓',
  },
  {
    title: 'Krushi Mauli Award',
    org: 'Agricultural Innovation Recognition',
    year: '2020',
    description: 'Awarded for significant contributions to agricultural technology and IoT-based precision farming solutions.',
    icon: '🌾',
  },
  {
    title: 'Women Achiever Award in the field of Education',
    org: 'National Recognition',
    year: '2016',
    description: 'Celebrated for excellence in academics, research leadership, and women empowerment initiatives in education.',
    icon: '🌟',
  },
  {
    title: 'Best Paper Award — IEEE Conference',
    org: 'IEEE Bombay Section',
    year: '2021',
    description: 'Awarded for presenting an outstanding research paper at the IEEE Bombay Section Signature Conference.',
    icon: '📄',
  },
  {
    title: 'IEEE Senior Member Elevation',
    org: 'IEEE',
    year: '2021',
    description: 'Elevated to IEEE Senior Member status for significant contributions to the profession over an extended period.',
    icon: '🏅',
  },
  {
    title: 'Best Faculty Award',
    org: 'Sandip Foundation',
    year: '2019',
    description: 'Recognized as the best faculty for outstanding academic contributions, research, and student guidance.',
    icon: '👩‍🏫',
  },
  {
    title: 'Research Excellence Award',
    org: 'State-Level Academic Body',
    year: '2018',
    description: 'Honored for prolific research output, publication record, and innovative project contributions.',
    icon: '🔬',
  },
  {
    title: 'Best Innovation Award',
    org: 'University-Level Competition',
    year: '2017',
    description: 'Awarded for innovative IoT-based project solutions presented at the university-level innovation competition.',
    icon: '💡',
  },
  {
    title: 'Outstanding Contribution to ISTE',
    org: 'Indian Society for Technical Education',
    year: '2019',
    description: 'Recognized for sustained and impactful contributions to the Indian Society for Technical Education chapter activities.',
    icon: '🎗️',
  },
];

export default function Awards() {
  const [searchQuery, setSearchQuery] = useState('');

  const handleFilterChange = useCallback((query) => {
    setSearchQuery(query);
  }, []);

  const filteredAwards = useMemo(() => {
    if (!searchQuery.trim()) return awards;
    const lowerQuery = searchQuery.toLowerCase();
    return awards.filter(
      (award) =>
        award.title.toLowerCase().includes(lowerQuery) ||
        award.org.toLowerCase().includes(lowerQuery) ||
        award.year.includes(lowerQuery) ||
        award.description.toLowerCase().includes(lowerQuery)
    );
  }, [searchQuery]);

  return (
    <section className="awards section-padding section-alt" id="awards">
      <div className="container">
        <div className="accent-line"></div>
        <h2 className="section-title">Awards & Recognition</h2>
        <p className="section-subtitle">
          Highlights from 26 prestigious awards and honors received over an illustrious career
        </p>

        <SearchFilter
          placeholder="Search awards — try 'IEEE', '2020', 'Women'..."
          onFilterChange={handleFilterChange}
          resultCount={filteredAwards.length}
          totalCount={awards.length}
        />

        {filteredAwards.length > 0 ? (
          <div className="awards__grid">
            {filteredAwards.map((award, i) => (
              <div
                key={`${award.title}-${award.year}`}
                className="awards__card"
                style={{ animationDelay: `${i * 0.06}s` }}
              >
                <div className="awards__card-header">
                  <span className="awards__icon">{award.icon}</span>
                  <span className="awards__year">{award.year}</span>
                </div>
                <h3 className="awards__title">{award.title}</h3>
                <p className="awards__org">{award.org}</p>
                <p className="awards__desc">{award.description}</p>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState query={searchQuery} />
        )}

        <div className="awards__total-badge">
          <span className="awards__total-number">26+</span>
          <span className="awards__total-label">Total Awards & Honors Received</span>
        </div>
      </div>
    </section>
  );
}
