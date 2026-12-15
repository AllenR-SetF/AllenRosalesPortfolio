// Personal details used across the site. Edit here, not in the components.
const base = import.meta.env.BASE_URL;

export const site = {
  name: 'Allen Rosales',
  title: 'Software Developer',
  location: 'Richmond, BC',
  tagline:
    'BCIT Computer Systems Technology student (Machine Learning option) building AI agents, web apps and ML models.',
  email: 'allenrosales3145@gmail.com',
  github: 'https://github.com/AllenR-SetF',
  // Drop a square photo at public/assets/photo.jpg, then set: `${base}assets/photo.jpg`
  photo: '',
  resume: `${base}assets/Allen_Rosales_Resume.pdf`,
  // Replace with your own short bio (one or two paragraphs).
  bio: [
    'Bio coming soon. Allen will write a short introduction here.',
  ],
  headlineSkills: ['Python', 'Java', 'C', 'Kotlin', 'R', 'JavaScript', 'React', 'Scikit-Learn'],
  skills: [
    { group: 'Languages', items: ['Python', 'Java', 'C', 'Kotlin', 'R', 'JavaScript'] },
    {
      group: 'Web and frameworks',
      items: ['HTML', 'CSS', 'React', 'Next.js', 'Tailwind CSS', 'Node.js', 'Express', 'FastAPI', 'JavaFX', 'Jetpack Compose'],
    },
    {
      group: 'AI and ML',
      items: ['Scikit-Learn', 'XGBoost', 'LightGBM', 'Pandas', 'NumPy', 'LLM APIs (Gemini, Groq)'],
    },
    { group: 'Developer tools', items: ['VS Code', 'JetBrains IDE', 'Git', 'Gradle'] },
    { group: 'Databases', items: ['MongoDB', 'Firebase', 'MySQL', 'PostgreSQL'] },
  ],
  education: [
    {
      school: 'British Columbia Institute of Technology (BCIT)',
      credential: 'Diploma, Computer Systems Technology, Machine Learning option',
      dates: 'Jan 2025 to Dec 2026',
    },
  ],
  volunteer: [
    {
      org: 'PICPA',
      role: 'Web Developer',
      dates: 'June 2026 to present',
      detail: "Redesigning the organization's website and gathering stakeholder requirements.",
      project: 'picpa',
    },
  ],
};

// Filter pills, in display order. A pill only shows when at least one project uses it.
export const categories = ['All', 'AI', 'Web apps', 'Websites', 'APIs', 'Games', 'Extensions'];
