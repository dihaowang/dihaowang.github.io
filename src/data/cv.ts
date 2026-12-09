import type { Education, Experience, Publication, Presentation } from '@/types/cv'
export const graduateSupervisor = {
  name: 'Tatsuya Iwaki',
  title: 'Professor of Psychology at Komazawa University',
  field: 'Physiological psychology and EEG research on emotion',
  labUrl: 'https://sites.google.com/view/iwakilab/%E3%83%9B%E3%83%BC%E3%83%A0',
  url: 'https://www.komazawa-u.ac.jp/academics/graduate/humanities/post-29.html',
}

export const education: Education[] = [
  {
    school: 'Komazawa University',
    time: '2024–2026',
    degree: 'M.A. in Psychology',
    gpa: {
      value: '3.88/4.00',
      label: 'Estimated coursework GPA',
      note: 'Credit-weighted conversion of 32 graded credits (S = 4.0, A = 3.0). The transcript reports letter grades, and the thesis carries no listed credits.',
    },
    thesisGrade: 'S',
    location: 'Tokyo, Japan',
    thesis: 'An Exploration of EEG Activity Corresponding to the Functional Expansion Theory of Disgust',
    description: 'I used EEG microstate analysis to study how brain activity changes over time during different forms of disgust.',
    supervisor: graduateSupervisor,
    coursework: [
      { course: 'Physiological Psychology I A/B', grade: 'S' },
      { course: 'Cognitive Psychology I A/B', grade: 'S' },
      { course: 'Behavior Analysis I B', grade: 'S' },
      { course: 'Physiological Psychology II A/B', grade: 'S' },
    ],
  },
  {
    school: 'J. F. Oberlin University',
    time: '2020–2024',
    degree: 'B.A. in Psychology',
    minor: 'Philosophy',
    gpa: { value: '3.03/4.00', label: 'Cumulative GPA (official transcript)' },
    thesisGrade: 'A',
    location: 'Tokyo, Japan',
    thesis: 'A Study on the Possibility of Deception Detection Using Chaotic Analysis of Fingertip Photoplethysmographic Signals',
    description: 'I studied how nonlinear analysis of fingertip pulse signals could help detect concealed information.',
    supervisor: {
      name: 'Taira Suzuki',
      title: 'Professor at J. F. Oberlin University',
      field: 'Experimental psychology, mind–body relationships, and analysis of physiological and behavioral data',
      url: 'https://www.obirin.ac.jp/professors/postgraduate/tairasuzuki/',
    },
    coursework: [
      { course: 'Statistical Methods in Psychology I/II', grade: 'A' },
      { course: 'Experimental Psychology Practicum', grade: 'A' },
      { course: 'Forensic and Criminal Psychology', grade: 'A' },
    ],
  },
]
export const experiences: Experience[] = [
  { company: 'Komazawa University', time: 'Aug 2025 - Oct 2025', title: 'Research Assistant', location: 'Tokyo, Japan', description: 'Supported a psychophysiological study of relief following stimulus offset, including experiment preparation, participant coordination, data quality checks, and conference materials.' },
  { company: 'Komazawa University', time: 'Apr 2024 - Jan 2026', title: 'Teaching Assistant', location: 'Tokyo, Japan', description: 'Supported Artificial Intelligence I and II over four semesters. Guided MATLAB analysis of sample physiological recordings in Biological Information Processing in Fall 2024 and Fall 2025.' },
]
export const languageSkills = [
  'Mandarin Chinese (native)',
  'English (academic and scientific writing)',
  'Japanese (JLPT N1)',
  'French (CEFR A1)',
]
export const skillGroups = [
  {
    title: 'Programming & Data Analysis',
    items: ['Python', 'MATLAB', 'R', 'SPSS', 'JASP'],
  },
  {
    title: 'EEG & Psychophysiology',
    items: ['EEG and event-related potentials (ERPs)', 'EEG microstate analysis', 'Physiological signal recording and analysis'],
  },
  {
    title: 'Research Methods',
    items: ['Experimental design', 'Participant coordination', 'Data quality checks and statistical analysis'],
  },
  {
    title: 'Research Communication',
    items: ['Manuscript writing', 'Conference posters and presentations', 'Instructional materials and lab support'],
  },
  {
    title: 'Languages',
    items: languageSkills,
  },
]
export const qualifications = [
  { title: "Certified Psychologist (Japan)", numberLabel: "Registration No.", number: "73406" },
  { title: "Certified Health Psychologist (Japan)", numberLabel: "Registration No.", number: "3009" },
  { title: "Senior Psychological Counselor (China)", numberLabel: "Certificate No.", number: "GP20QP018064538" },
  { title: "Family Education Instructor (China)", numberLabel: "Certificate No.", number: "GP1901707451" },
]
export const memberships = [
  { title: 'The Japanese Psychological Association', time: '2024–present', role: 'Member' },
  { title: 'Japanese Society for Physiological Psychology and Psychophysiology', time: '2024–present', role: 'Member' },
]
export const engagementActivities = [
  { role: 'Community volunteer', title: 'Children’s Cafeteria (Kodomo Shokudō) Programs', organization: 'Sagamihara City, Japan' },
]
export const additionalExperience: Experience[] = [
  {
    company: 'PricewaterhouseCoopers (PwC)',
    time: 'Feb 2022 - Apr 2022',
    title: 'Management Consulting Intern',
    location: 'Shenzhen, China',
    description: 'Supported consulting projects through data analysis, industry research, and preparation of reports and presentations.',
  },
]
export const publications: Publication[] = [
  {
    category: 'journal', status: 'Published journal article', time: '2026',
    title: 'Exploration of EEG activity corresponding to the functional expansion theory of disgust',
    authors: 'Dihao Wang, Tatsuya Iwaki',
    journal: 'International Journal of Psychophysiology, 228, 113451',
    doi: '10.1016/j.ijpsycho.2026.113451', link: 'https://doi.org/10.1016/j.ijpsycho.2026.113451',
    abstract: 'An EEG microstate study examining the temporal dynamics of different disgust domains.',
  },
  {
    category: 'journal', status: 'Published journal article', time: '2026',
    title: 'Relief emerges as an offset-locked emotional response: Self-reported and neural evidence',
    authors: 'Tatsuya Iwaki, Dihao Wang, Yudai Abe', journal: 'Biological Psychology, 211, 109413',
    doi: '10.1016/j.biopsycho.2026.109413', link: 'https://doi.org/10.1016/j.biopsycho.2026.109413',
    abstract: 'A study of relief following aversive stimulus termination, combining continuous subjective ratings and EEG.',
  },
  {
    category: 'journal', status: 'Published journal article', time: '2026',
    title: 'A chaos-based analysis of finger plethysmogram for deception detection: effects of stimulus similarity on concealed information processing',
    authors: 'Dihao Wang', journal: 'Advances in Social Behavior Research, 17(4), 83–90',
    doi: '10.54254/2753-7102/2026.32773', link: 'https://doi.org/10.54254/2753-7102/2026.32773',
    abstract: 'An examination of chaotic dynamics in fingertip pulse signals during concealed information processing.',
  },
  {
    category: 'conference', status: 'Published conference paper', time: '2026',
    title: 'Early Screening of Mild Cognitive Impairment with Wearable EEG via Explainable Multiple Instance Learning',
    authors: 'Dihao Wang, Yuwei Li', journal: 'CONF-SEML 2026 · Applied and Computational Engineering',
    doi: '10.54254/2755-2721/2026.33001', link: 'https://doi.org/10.54254/2755-2721/2026.33001',
  },
  {
    category: 'conference', status: 'Published conference paper', time: '2024',
    title: 'Integrative approaches in cognitive neuroscience: Computational tools for analyzing EEG and fMRI data',
    authors: 'Yi Hu, Dihao Wang', journal: 'CONF-MLA 2024 · Applied and Computational Engineering, 82, 148–153',
    doi: '10.54254/2755-2721/82/20240963', link: 'https://doi.org/10.54254/2755-2721/82/20240963',
  },
  {
    category: 'conference', status: 'Published conference paper', time: '2024',
    title: 'Sleep stages and brain oscillations: An in-depth analysis using quantitative and mathematical models',
    authors: 'Dihao Wang', journal: 'ICEGEE 2024 · Theoretical and Natural Science, 37, 15–20',
    doi: '10.54254/2753-8818/37/20240221', link: 'https://doi.org/10.54254/2753-8818/37/20240221',
  },
  {
    category: 'conference', status: 'Published conference paper', time: '2024',
    title: "EEG and brain network analysis in the early diagnosis of Alzheimer's disease",
    authors: 'Dihao Wang', journal: 'ICBioMed 2024 · Theoretical and Natural Science, 58, 60–65',
    doi: '10.54254/2753-8818/58/20241336', link: 'https://doi.org/10.54254/2753-8818/58/20241336',
  },
  {
    category: 'manuscript', status: 'Submission in progress · Journal of Psychophysiology', time: '2026',
    title: 'Autonomic responses to three types of disgust during video viewing: Temporal trajectories and mean changes',
    authors: 'Dihao Wang, Tatsuya Iwaki', journal: '',
    abstract: 'A secondary analysis comparing the time courses and mean changes of heart rate and skin conductance across three disgust domains and a neutral condition.',
  },
  {
    category: 'manuscript', status: 'Conference paper in preparation · Tentative IEEE submission', time: '',
    title: 'Duration-Adjusted Deep Sequence Learning for Higher-Order History Dependence in Emotional EEG Microstates',
    authors: '', journal: '',
    abstract: 'This draft uses duration-aware sequence models to test whether earlier EEG microstates improve prediction of later transitions during emotion processing.',
  },
  {
    category: 'manuscript', status: 'Collaborative manuscript in preparation', time: '',
    title: 'Personalizing VR music companionship for community-dwelling older adults',
    authors: '', journal: '',
    abstract: 'A semi-synthetic study of how to select music and virtual companion responses using prior exposures and simulated emotional recovery trajectories.',
  },
]
export const presentations: Presentation[] = [
  { title: 'Emergence of relief following stimulus offset', authors: 'Tatsuya Iwaki, Dihao Wang, Yudai Abe', originalTitle: '刺激のオフセットに伴う安堵感の生起', time: 'September 16, 2026', journal: '28th Annual Meeting of the Japan Society of Kansei Engineering', status: 'Co-authored oral presentation', presenter: 'Tatsuya Iwaki', location: 'Tower Hall Funabori, Edogawa, Tokyo, Japan', program: 'https://www.jske.org/wp/wp-content/uploads/2026/06/jske28_timetable_202606151950.pdf#page=5', description: 'This presentation addressed how the experience of relief unfolds after an unpleasant stimulus ends.' },
  {
    title: 'Exploring EEG activity across evolutionary categories of disgust',
    originalTitle: '嫌悪感の進化的分類に対応した脳波活動の探求',
    authors: 'Dihao Wang, Tatsuya Iwaki',
    time: 'April 26, 2026',
    journal: '44th Annual Meeting of the Japanese Society for Physiological Psychology and Psychophysiology and 34th Annual Meeting of the Japan Society for Research on Emotions',
    status: 'Poster presentation',
    session: 'B15',
    presenter: 'Dihao Wang',
    location: 'Nagoya University, Higashiyama Campus, Nagoya, Japan',
    program: 'https://www.k-gakkai.jp/jspp-jsre2026/common/pdf/program.pdf#page=17',
  },
  {
    title: 'A preliminary study of the temporal dynamics of relief following stimulus offset',
    originalTitle: '刺激のオフセットに伴う安堵感の時間特性に関する予備的研究',
    authors: 'Tatsuya Iwaki, Yudai Abe, Dihao Wang',
    time: 'May 25, 2025',
    journal: '43rd Annual Meeting of the Japanese Society for Physiological Psychology and Psychophysiology',
    status: 'Co-authored poster presentation',
    session: 'B17',
    presenter: 'Tatsuya Iwaki',
    location: 'Jin-ai University, Echizen, Fukui, Japan',
    program: 'https://www.k-gakkai.jp/jspp2025/common/pdf/program.pdf#page=11',
  },
]
