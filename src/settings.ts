interface Profile {
  fullName: string
  title: string
  institute: string
  author_name: string
  research_areas: { title: string; description: string; field: string }[]
}
export const profile: Profile = {
  fullName: 'Dihao Wang',
  title: 'Early-career Researcher in Cognitive Neuroscience',
  institute: '',
  author_name: 'Dihao Wang',
  research_areas: [
    { title: 'EEG & Event-related Potentials', description: 'Understanding the time course of cognitive and emotional processing through electrophysiology.', field: 'biology' },
    { title: 'Emotion & Psychophysiology', description: 'Exploring emotional experience and its physiological correlates, with a focus on disgust and relief.', field: 'biology' },
    { title: 'EEG Microstates & Computational Methods', description: 'Interests in large-scale brain dynamics and computational approaches to psychological research.', field: 'computer-science' },
  ],
}
export const social = {
  email: 'outekikou@gmail.com',
  linkedin: 'https://www.linkedin.com/in/dihao-wang-057bb7257/',
  x: '', bluesky: '',
  github: 'https://github.com/dihaowang',
  gitlab: '', scholar: 'https://scholar.google.com/citations?user=0PW12egAAAAJ&hl=en', inspire: '', arxiv: '',
  orcid: 'https://orcid.org/0009-0009-6621-9244',
}
export const template = {
  website_url: 'https://dihaowang.github.io',
  menu_left: false,
  transitions: true,
  lightTheme: 'light', darkTheme: 'dark',
  excerptLength: 200, postPerPage: 5,
  base: '',
}
export const seo = {
  default_title: 'Dihao Wang | Psychology, Cognitive Neuroscience & EEG',
  default_description: 'Dihao Wang is a psychology graduate of Komazawa University studying cognition and emotion with EEG, psychophysiology, and computational modelling.',
  default_image: '/images/social-preview.png',
}
