const fs = require('fs');
const path = require('path');

const inputFile = path.join(__dirname, 'converted (1).md');
const outputFile = path.join(__dirname, 'src/data/activities.json');

const rawText = fs.readFileSync(inputFile, 'utf-8');

const schema = {
  id: "",
  category: "",
  subCategory: "",
  eventTitle: "",
  organizationName: "",
  eventType: "",
  role: "",
  topic: "",
  date: "",
  year: "",
  location: "",
  externalLink: "",
  tags: [],
  description: "",
  certificateFiles: [],
  galleryImages: [],
  eventDocuments: [],
  createdAt: "",
  updatedAt: ""
};

const activities = [];
const generateId = (prefix) => `${prefix}-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;

const getYear = (dateStr) => {
  if (!dateStr) return "";
  const match = dateStr.match(/\b(19|20)\d{2}\b/);
  return match ? match[0] : "";
};

const generateDescription = (category, topic, org, role) => {
  if (!topic && !org) return "";
  const t = topic || "a specialized topic";
  const o = org || "a renowned organization";
  
  if (category === 'Resource Person Activities') {
    return `Delivered an expert session focusing on ${t}. The session covered practical implementation methods, innovation opportunities, and recent industry trends at ${o}.`;
  }
  if (category === 'Workshops & FDPs') {
    return `Participated in a comprehensive workshop/FDP covering ${t}, including ecosystem development, innovation support systems, and practical methodologies organized by ${o}.`;
  }
  if (category === 'Research Publications') {
    return `Published research exploring ${t}, contributing to advancements in the field, in association with ${o}.`;
  }
  if (category === 'Awards & Recognitions') {
    return `Honored with an award/recognition for outstanding contributions in ${t} by ${o}.`;
  }
  if (category === 'IEEE Activities') {
    return `Contributed as ${role} for ${t} organized by ${o}, promoting technological innovation and professional development within the IEEE community.`;
  }
  return `Participated as ${role} focusing on ${t} in collaboration with ${o}.`;
};

// We will split the text into sections based on known headers.
const sections = [
  { header: "Dr Gayatri Phade as a Resource Person", mode: "resource-person" },
  { header: "Worked as Resource Person", mode: "resource-person" },
  { header: "Publication in International Journals", mode: "publications" },
  { header: "Paper Presentation in International Conferences", mode: "publications" },
  { header: "Patents:", mode: "patents" },
  { header: "Awards:", mode: "awards" },
  { header: "Books published /Chapters contributed", mode: "books" },
  { header: "Recognition:", mode: "recognitions" }
];

// Clean excessive spacing
let text = rawText.replace(/\s+/g, ' ');

// Process section by section
// We can find indices of headers and extract text between them
const sectionIndices = [];
sections.forEach(sec => {
  const idx = text.indexOf(sec.header);
  if (idx !== -1) {
    sectionIndices.push({ idx, mode: sec.mode });
  }
});
sectionIndices.sort((a, b) => a.idx - b.idx);

for (let i = 0; i < sectionIndices.length; i++) {
  const start = sectionIndices[i].idx;
  const end = (i + 1 < sectionIndices.length) ? sectionIndices[i+1].idx : text.length;
  const sectionText = text.substring(start, end);
  const mode = sectionIndices[i].mode;
  
  // Now inside this sectionText, we look for items starting with digits.
  // We can split by regex `\s+(?:\d{1,3})\s+` to get all the items!
  // Note: we need to be careful as dates can have digits.
  // But usually it's " 1 ", " 2 ", " 3 ".
  const items = sectionText.split(/\s+(?=[1-9][0-9]{0,2}\s+[A-Z])/);
  
  items.forEach(item => {
    const match = item.match(/^(\d{1,3})\s+(.+)/);
    if (match) {
      let rest = match[2].trim();
      let date = "";
      let topic = "";
      let org = "";
      let eventTitle = "";
      let role = "";
      
      const dateMatch = rest.match(/(\d{1,2}(st|nd|rd|th)?\s*[A-Za-z]+\s*\d{4}|\d{1,2}\s*[-/]\s*\d{1,2}\s*[-/]\s*\d{2,4}|[A-Za-z]+\s+\d{4}|\d{4})\b\s*$/i);
      if (dateMatch) {
          date = dateMatch[0].trim();
          rest = rest.substring(0, rest.length - date.length).trim();
      }
      
      const parts = rest.split(/  +/).filter(p => p.trim() !== '');
      if (parts.length >= 3) {
          org = parts[0];
          eventTitle = parts[1];
          topic = parts.slice(2).join(' ');
      } else {
          // just use whole text
          topic = rest;
          org = "Various Organizations";
      }

      const activity = { ...schema };
      activity.id = generateId('act');
      activity.date = date;
      activity.year = getYear(date);
      activity.createdAt = new Date().toISOString();
      activity.updatedAt = new Date().toISOString();
      activity.topic = topic;
      activity.organizationName = org;
      activity.eventTitle = eventTitle || topic;

      if (mode === 'resource-person') {
        activity.category = 'Resource Person Activities';
        activity.role = "Resource Person";
      } else if (mode === 'publications') {
        activity.category = 'Research Publications';
        activity.role = "Author/Presenter";
      } else if (mode === 'awards') {
        activity.category = 'Awards & Recognitions';
        activity.role = "Awardee";
      } else if (mode === 'patents') {
        activity.category = 'Innovation & Incubation';
        activity.subCategory = 'Patents';
        activity.role = "Inventor";
      } else if (mode === 'books') {
        activity.category = 'Research Publications';
        activity.subCategory = 'Books/Chapters';
        activity.role = "Author";
      } else if (mode === 'recognitions') {
        activity.category = 'Awards & Recognitions';
        activity.role = "Recognized Expert";
      }
      
      activity.description = generateDescription(activity.category, activity.topic, activity.organizationName, activity.role);
      
      if (activity.category && !activities.some(a => a.topic === activity.topic)) {
        activities.push(activity);
      }
    }
  });
}

// Post-processing to match the exact categories requested by user
const finalActivities = [];
activities.forEach(act => {
    const validCategories = [
        "Resource Person Activities", "Expert Lectures", "Workshops & FDPs", 
        "Conferences", "Research Publications", "Awards & Recognitions", 
        "IEEE Activities", "Startup & Entrepreneurship", "Innovation & Incubation", 
        "Reviewer Roles", "Session Chair Roles", "Jury Member Activities", 
        "Academic Committees", "Women Empowerment Activities", 
        "Student Development Programs", "Gallery Events", "Certificates & Documents"
    ];
    
    const text = (act.topic + " " + act.eventTitle + " " + act.role).toLowerCase();
    
    if (text.includes("expert lecture") || text.includes("expert talk")) act.category = "Expert Lectures";
    else if (text.includes("workshop") || text.includes("fdp") || text.includes("sttp")) act.category = "Workshops & FDPs";
    else if (text.includes("conference")) act.category = "Conferences";
    else if (text.includes("ieee")) act.category = "IEEE Activities";
    else if (text.includes("startup") || text.includes("entrepreneur")) act.category = "Startup & Entrepreneurship";
    else if (text.includes("reviewer")) act.category = "Reviewer Roles";
    else if (text.includes("session chair") || text.includes("chair")) act.category = "Session Chair Roles";
    else if (text.includes("jury") || text.includes("judge") || text.includes("evaluator")) act.category = "Jury Member Activities";
    else if (text.includes("committee") || text.includes("board of studies")) act.category = "Academic Committees";
    else if (text.includes("women")) act.category = "Women Empowerment Activities";
    else if (text.includes("student") || text.includes("induction")) act.category = "Student Development Programs";

    if (!validCategories.includes(act.category)) {
        act.category = "Resource Person Activities"; // fallback
    }

    finalActivities.push(act);
});

const categorizedData = {};
finalActivities.forEach(act => {
  if (!categorizedData[act.category]) {
    categorizedData[act.category] = [];
  }
  categorizedData[act.category].push(act);
});

fs.writeFileSync(outputFile, JSON.stringify(categorizedData, null, 2));

const sampleDataContent = `export const ACTIVITY_CATEGORIES = [
  { key: 'Resource Person Activities', label: 'Resource Person Activities', icon: '🎤' },
  { key: 'Expert Lectures', label: 'Expert Lectures', icon: '📢' },
  { key: 'Workshops & FDPs', label: 'Workshops & FDPs', icon: '🛠️' },
  { key: 'Conferences', label: 'Conferences', icon: '📋' },
  { key: 'Research Publications', label: 'Research Publications', icon: '🔬' },
  { key: 'Awards & Recognitions', label: 'Awards & Recognitions', icon: '🏆' },
  { key: 'IEEE Activities', label: 'IEEE Activities', icon: '⚡' },
  { key: 'Startup & Entrepreneurship', label: 'Startup & Entrepreneurship', icon: '🚀' },
  { key: 'Innovation & Incubation', label: 'Innovation & Incubation', icon: '💡' },
  { key: 'Reviewer Roles', label: 'Reviewer Roles', icon: '📝' },
  { key: 'Session Chair Roles', label: 'Session Chair Roles', icon: '🪑' },
  { key: 'Jury Member Activities', label: 'Jury Member Activities', icon: '⚖️' },
  { key: 'Academic Committees', label: 'Academic Committees', icon: '🏫' },
  { key: 'Women Empowerment Activities', label: 'Women Empowerment Programs', icon: '👩‍💼' },
  { key: 'Student Development Programs', label: 'Student Development Programs', icon: '🧑‍🎓' }
];

export const YEAR_FILTERS = ['All', '2026', '2025', '2024', '2023', '2022', 'Previous'];

const sampleActivities = ${JSON.stringify(categorizedData, null, 2)};

export default sampleActivities;
`;

fs.writeFileSync(path.join(__dirname, 'src/data/sampleData.js'), sampleDataContent);

console.log(`Successfully parsed ${finalActivities.length} activities into ${outputFile} and updated sampleData.js`);
