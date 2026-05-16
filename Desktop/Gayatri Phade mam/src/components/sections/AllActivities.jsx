import ActivitySection from './ActivitySection';
import { ACTIVITY_CATEGORIES } from '../../data/sampleData';

const sectionSubtitles = {
  'resource-person': 'Invited as resource person at various national and international events',
  'expert-lectures': 'Expert lectures delivered at engineering institutions and technical forums',
  'chief-guest': 'Invited as chief guest for inaugurations, celebrations, and ceremonies',
  'startup-entrepreneurship': 'Mentoring and promoting startup culture and entrepreneurship',
  'innovation-incubation': 'Contributing to innovation cells and incubation centers',
  'research-activities': 'Research supervision, funded projects, and journal publications',
  'ieee-activities': 'Active involvement in IEEE professional activities and student branches',
  'fdp-workshops': 'Faculty development programs and hands-on workshops organized and conducted',
  'conferences': 'Papers presented and contributions at national and international conferences',
  'reviewer-chair': 'Peer review and session chairing roles at journals and conferences',
  'academic-committees': 'Board of Studies, examination committees, and university panels',
  'phd-evaluation': 'PhD thesis evaluation and viva-voce examination roles',
  'curriculum-development': 'Designing and modernizing engineering curricula aligned with NEP 2020',
  'jury-member': 'Judging hackathons, innovation challenges, and startup competitions',
  'women-empowerment': 'Programs and initiatives promoting women empowerment through technology',
  'student-development': 'Career guidance, placement preparation, and mentorship programs',
  'embedded-iot': 'Hands-on sessions and seminars on embedded systems and IoT technologies',
  'research-proposals': 'Guiding faculty and researchers in writing competitive research proposals',
  'community-outreach': 'Technology-driven community service and rural development initiatives',
  'media-interviews': 'Media appearances, radio talks, and public engagements',
  'achievements': 'Awards, honors, and recognitions received for professional excellence',
  'recent-events': 'Latest events, conferences, and activities',
};

export default function AllActivities() {
  return (
    <>
      {ACTIVITY_CATEGORIES.map((cat, i) => (
        <ActivitySection
          key={cat.key}
          categoryKey={cat.key}
          title={cat.label}
          subtitle={sectionSubtitles[cat.key] || `Activities related to ${cat.label}`}
          icon={cat.icon}
          isAlt={i % 2 !== 0}
        />
      ))}
    </>
  );
}
