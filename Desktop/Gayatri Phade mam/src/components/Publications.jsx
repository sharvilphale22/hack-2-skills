import { useState } from 'react';
import './Publications.css';

const publications = [
  {
    title: 'IoT Based Drone for Precision Farming',
    journal: 'International Journal — IoT & Smart Agriculture',
    year: '2023',
    type: 'journal',
    doi: '#',
  },
  {
    title: 'Smart KYC System using CNN',
    journal: 'International Conference on Deep Learning & AI',
    year: '2022',
    type: 'conference',
    doi: '#',
  },
  {
    title: 'Smart Mirror using ARM Processor',
    journal: 'International Journal — Embedded Systems',
    year: '2022',
    type: 'journal',
    doi: '#',
  },
  {
    title: 'Tire Pressure Monitoring System using IoT',
    journal: 'IEEE Conference Proceedings',
    year: '2021',
    type: 'conference',
    doi: '#',
  },
  {
    title: 'IoT-Based Smart Agriculture Monitoring and Control System',
    journal: 'International Journal of Advanced Research in Electronics',
    year: '2021',
    type: 'journal',
    doi: '#',
  },
  {
    title: 'Hand Gesture Recognition for Robotic Arm Control',
    journal: 'National Conference on Emerging Trends in E&TC',
    year: '2020',
    type: 'conference',
    doi: '#',
  },
  {
    title: 'Automated Milk Quality Analysis Using Sensor Fusion',
    journal: 'International Journal of Sensor Networks',
    year: '2020',
    type: 'journal',
    doi: '#',
  },
  {
    title: 'Speech Synthesis System for Assistive Communication',
    journal: 'IEEE International Conference on Signal Processing',
    year: '2019',
    type: 'conference',
    doi: '#',
  },
];

const filters = ['all', 'journal', 'conference'];

export default function Publications() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filtered = activeFilter === 'all'
    ? publications
    : publications.filter((p) => p.type === activeFilter);

  return (
    <section className="publications section-padding section-alt" id="publications">
      <div className="container">
        <div className="accent-line"></div>
        <h2 className="section-title">Publications</h2>
        <p className="section-subtitle">Selected from 40+ research papers and conference proceedings</p>

        <div className="pub__filters">
          {filters.map((f) => (
            <button
              key={f}
              className={`pub__filter ${activeFilter === f ? 'pub__filter--active' : ''}`}
              onClick={() => setActiveFilter(f)}
              id={`filter-${f}`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        <div className="pub__list">
          {filtered.map((pub, i) => (
            <div key={i} className="pub__item">
              <div className="pub__item-body">
                <span className={`pub__badge pub__badge--${pub.type}`}>
                  {pub.type === 'journal' ? 'Journal' : 'Conference'}
                </span>
                <h3 className="pub__title">{pub.title}</h3>
                <p className="pub__journal">{pub.journal}</p>
              </div>
              <div className="pub__item-meta">
                <span className="pub__year">{pub.year}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
