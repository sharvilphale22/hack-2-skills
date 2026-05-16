import { useState } from 'react';
import './Research.css';

const areas = [
  {
    icon: '📡',
    title: 'Internet of Things (IoT)',
    desc: 'Designing and implementing connected systems for smart agriculture, healthcare monitoring, and industrial automation using sensor networks.',
    tags: ['Sensor Networks', 'Smart Agriculture', 'Industrial IoT'],
  },
  {
    icon: '🔧',
    title: 'Embedded Systems',
    desc: 'Research in ARM-based processing, microcontroller design, and real-time embedded applications for assistive technology and automation.',
    tags: ['ARM Processors', 'Microcontrollers', 'Real-Time Systems'],
  },
  {
    icon: '📊',
    title: 'Signal Processing',
    desc: 'Advanced digital signal processing techniques for communication systems, image analysis, and pattern recognition applications.',
    tags: ['Digital Filters', 'Image Processing', 'Pattern Recognition'],
  },
  {
    icon: '👩‍💼',
    title: 'Women Entrepreneurship',
    desc: 'Empowering women through technology-enabled entrepreneurship programs, skill development initiatives, and innovation-driven community impact.',
    tags: ['Empowerment', 'Skill Development', 'Innovation'],
  },
];

export default function Research() {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  return (
    <section className="research section-padding" id="research">
      <div className="container">
        <div className="accent-line"></div>
        <h2 className="section-title">Research Areas</h2>
        <p className="section-subtitle">Domains where I actively contribute and explore</p>

        <div className="research__grid">
          {areas.map((area, i) => (
            <div
              key={i}
              className={`research__card ${hoveredIdx === i ? 'research__card--active' : ''}`}
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              <span className="research__icon">{area.icon}</span>
              <h3 className="research__card-title">{area.title}</h3>
              <p className="research__card-desc">{area.desc}</p>
              <div className="research__tags">
                {area.tags.map((tag) => (
                  <span key={tag} className="research__tag">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
