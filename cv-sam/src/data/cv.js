// Works out how long you've worked somewhere, e.g. "2 years 11 months"
export const employmentDuration = (startDate) => {
  const now = new Date();
  let months = (now.getFullYear() - startDate.getFullYear()) * 12 + (now.getMonth() - startDate.getMonth());
  if (now.getDate() < startDate.getDate()) months -= 1;
  const years = Math.floor(months / 12);
  const rest = months % 12;
  const y = years > 0 ? `${years} year${years !== 1 ? 's' : ''}` : '';
  const m = rest > 0 ? `${rest} month${rest !== 1 ? 's' : ''}` : '';
  return [y, m].filter(Boolean).join(' ') || 'just started';
};

// Each trait has one line of real proof. `pos` moves the contour map so every card looks different.
export const traits = [
  { name: 'Perseverance', proof: 'VMBO → MBO → HBO ICT. Still climbing, one level at a time.', pos: '10% 20%' },
  { name: 'Persistent', proof: 'Working at Fashion Café since 2024, next to my studies.', pos: '80% 10%' },
  { name: 'Efficient', proof: 'Helped my hackathon team with Git, so we had almost no merge conflicts.', pos: '30% 90%' },
  { name: 'Creative', proof: 'From a dusk-themed webshop to a pixel-art game in Godot.', pos: '90% 70%' },
  { name: 'Humor', proof: 'Built this site 4 m below sea level. And yes, the logo is a pixel heart.', pos: '50% 40%' },
];

export const education = [
  { title: 'HBO ICT (year 2)', place: 'Windesheim Almere', when: '2025 — present' },
  { title: 'Software Development (MBO 4)', place: 'MBO College Almere', when: '2023 — 2025' },
  { title: 'VMBO', place: 'Porteum, Lelystad', when: '2019 — 2023' },
];

export const work = [
  { title: 'Software Engineer intern', place: 'Domits', when: '6 months' },
  { title: 'Hospitality employee', place: 'Fashion Café', when: `${employmentDuration(new Date(2024, 0, 3))} — present` },
  { title: 'Stock replenishment', place: 'Plus', when: '1 year 3 months' },
  { title: 'Hospitality employee', place: 'Patat Lin', when: '3 months' },
];

export const languages = [
  { title: 'Dutch', place: 'Native', when: '' },
  { title: 'English', place: 'Fluent', when: '' },
  { title: 'Cantonese / Mandarin', place: 'Spoken', when: '' },
];

// The route on the résumé. `years` = time until the next stop, so the gaps are drawn to scale.
export const route = [
  { year: '2019', title: 'VMBO', place: 'Porteum, Lelystad', years: 4 },
  { year: '2023', title: 'Software Development (MBO 4)', place: 'MBO College Almere', years: 2 },
  { year: '2025', title: 'HBO ICT', place: 'Windesheim Almere · now year 2', years: 2 },
  { year: 'Next', title: 'Internship', place: 'Your team?', years: 0 },
];

export const contact = {
  email: 'siu7279@outlook.com',
  linkedin: 'https://www.linkedin.com/in/sam-siu-77b44b256/',
  github: 'https://github.com/Muubii',
};
