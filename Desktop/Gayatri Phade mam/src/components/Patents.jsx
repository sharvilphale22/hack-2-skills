import './Patents.css';

const patents = [
  {
    title: 'Speaking Aid for Dumb Using Speech Synthesizer',
    number: 'Patent Filed',
    year: '2021',
    description: 'An assistive device that converts gestures and text input into synthesized speech to help individuals with speech disabilities communicate effectively.',
    status: 'Published',
  },
  {
    title: 'Hand Gesture Controlled Robotic Arm',
    number: 'Patent Filed',
    year: '2020',
    description: 'A robotic arm system controlled through real-time hand gesture recognition using embedded sensors and microcontroller-based processing.',
    status: 'Published',
  },
  {
    title: 'Milk Analyzer',
    number: 'Patent Filed',
    year: '2020',
    description: 'An IoT-enabled device for real-time analysis and quality testing of milk, measuring parameters like fat content, SNF, and adulteration levels.',
    status: 'Published',
  },
  {
    title: 'Smart Flexible Pavement Deflectometer',
    number: 'Patent Filed',
    year: '2021',
    description: 'Automated road surface quality assessment system using embedded sensors with IoT connectivity for real-time pavement condition monitoring.',
    status: 'Published',
  },
  {
    title: 'IoT Based Smart Agriculture Monitoring System',
    number: 'Patent Filed',
    year: '2022',
    description: 'Comprehensive smart farming solution using sensor networks for precision agriculture monitoring including soil moisture, temperature, and crop health.',
    status: 'Published',
  },
  {
    title: 'Tire Pressure Monitoring System Using IoT',
    number: 'Patent Filed',
    year: '2021',
    description: 'Real-time tire pressure and temperature monitoring system with IoT connectivity and automated alert mechanisms for vehicle safety.',
    status: 'Granted',
  },
  {
    title: 'Cashless Vending Machine',
    number: 'Patent Filed',
    year: '2022',
    description: 'IoT-enabled vending machine solution with integrated digital payment system, inventory management, and campus-wide deployment capabilities.',
    status: 'Published',
  },
  {
    title: 'Smart Mirror Using ARM Processor',
    number: 'Patent Filed',
    year: '2019',
    description: 'An interactive smart mirror leveraging ARM-based processing for real-time display of weather, news, calendar, and health data overlays.',
    status: 'Published',
  },
  {
    title: 'Smart KYC System Using CNN',
    number: 'Patent Filed',
    year: '2022',
    description: 'Automated Know Your Customer verification system using Convolutional Neural Networks for facial recognition and document validation.',
    status: 'Published',
  },
];

export default function Patents() {
  return (
    <section className="patents section-padding" id="patents">
      <div className="container">
        <div className="accent-line"></div>
        <h2 className="section-title">Patents & Innovations</h2>
        <p className="section-subtitle">
          9 patents filed encompassing IoT, assistive technology, and smart systems
        </p>

        <div className="patents__grid">
          {patents.map((patent, i) => (
            <div
              key={i}
              className="patents__card"
              style={{ animationDelay: `${i * 0.07}s` }}
            >
              <div className="patents__card-top">
                <span className="patents__status-badge" data-status={patent.status.toLowerCase()}>
                  {patent.status}
                </span>
                <span className="patents__year">{patent.year}</span>
              </div>
              <h3 className="patents__title">{patent.title}</h3>
              <p className="patents__desc">{patent.description}</p>
              <div className="patents__footer">
                <span className="patents__tag">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2L2 7l10 5 10-5-10-5z" />
                    <path d="M2 17l10 5 10-5" />
                    <path d="M2 12l10 5 10-5" />
                  </svg>
                  {patent.number}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="patents__summary">
          <div className="patents__summary-stat">
            <span className="patents__summary-number">9</span>
            <span className="patents__summary-label">Total Patents</span>
          </div>
          <div className="patents__summary-divider"></div>
          <div className="patents__summary-stat">
            <span className="patents__summary-number">8</span>
            <span className="patents__summary-label">Published</span>
          </div>
          <div className="patents__summary-divider"></div>
          <div className="patents__summary-stat">
            <span className="patents__summary-number">1</span>
            <span className="patents__summary-label">Granted</span>
          </div>
        </div>
      </div>
    </section>
  );
}
