// ─────────────────────────────────────────────────────────────
// ALL SCHOOL DETAILS LIVE HERE. Edit this file, nothing else.
// Everything marked SAMPLE must be replaced before going live.
// ─────────────────────────────────────────────────────────────

export const school = {
  name: 'CHA Group of Schools', // also change <title> in index.html
  address: ['Door number, Street name', 'Area, City', 'State, PIN code'], // SAMPLE
  phone: '+91 00000 00000', // SAMPLE
  email: 'office@yourschool.in', // SAMPLE
  // Country code + number, digits only, e.g. '919876543210'.
  // While empty, WhatsApp opens and asks who to send the message to.
  whatsapp: '',
  // Handle without the @, e.g. 'myschool'. While empty, opens instagram.com.
  instagram: '',
  officeHours: 'Monday to Saturday, 9:00 am to 4:30 pm', // SAMPLE
}

export const whatsappLink = (text) =>
  `https://wa.me/${school.whatsapp}?text=${encodeURIComponent(text)}`
export const instagramLink = `https://www.instagram.com/${school.instagram}`
export const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  [school.name, ...school.address].join(', '),
)}`
export const defaultMessage = `Hello ${school.name}, I would like to know more about admissions.`

export const navLinks = [
  ['Academics', 'academics'],
  ['IIT-JEE', 'iit'],
  ['Labs', 'labs'],
  ['Playground', 'playground'],
  ['Events', 'events'],
  ['Culture', 'culture'],
  ['Transport', 'transport'],
  ['Contact', 'contact'],
]

// SAMPLE: match these to what your school offers
export const stages = [
  { name: 'Pre-primary', classes: 'Nursery to UKG', text: 'Stories, songs, sand and shapes. Children learn to speak up, share and hold a pencil, in that order.' },
  { name: 'Primary', classes: 'Class 1 to 5', text: 'Reading, number sense and the environment, with art, music and games in every week.' },
  { name: 'Middle', classes: 'Class 6 to 8', text: 'Science moves into the lab. Coding begins, and the optional IIT foundation opens.' },
  { name: 'High school', classes: 'Class 9 to 10', text: 'Full board syllabus with regular revision, written practice and doubt sessions.' },
  { name: 'Senior secondary', classes: 'Class 11 to 12', text: 'Choose MPC with JEE preparation, BiPC, or commerce. Board exams stay in focus.' },
]

// SAMPLE: schedule details
export const iitStages = [
  {
    label: 'Class 6 to 8', title: 'Foundation',
    text: 'No exam pressure yet. Students build speed with numbers and learn to ask why a formula works.',
    points: [
      ['Subjects', 'Mathematics, physics, chemistry, logical reasoning'],
      ['Classes', 'Inside the school timetable, with no extra coaching centre'],
      ['Practice', 'Weekly problem sheet, solved together in class'],
      ['Exams to try', 'Maths and science Olympiads'],
    ],
  },
  {
    label: 'Class 9 to 10', title: 'Advanced foundation',
    text: 'Board topics are taught once, in depth, so the same chapter serves the board exam and JEE.',
    points: [
      ['Subjects', 'Mathematics, physics, chemistry, mental ability'],
      ['Classes', 'School hours plus after-school problem sessions'],
      ['Practice', 'Chapter tests with a written review of every mistake'],
      ['Exams to try', 'Olympiads and school scholarship tests'],
    ],
  },
  {
    label: 'Class 11 to 12', title: 'JEE Main and Advanced',
    text: 'The full two-year programme, run alongside Class 11 and 12 by one team of teachers.',
    points: [
      ['Subjects', 'Physics, chemistry and mathematics to JEE Advanced level'],
      ['Classes', 'Integrated timetable with a daily doubt hour'],
      ['Practice', 'Computer-based mock tests in the real exam pattern'],
      ['Exams', 'Class 12 boards, JEE Main, JEE Advanced'],
    ],
  },
]

// General facts about the national process. Check against official sites each year.
export const iitRoad = [
  { title: 'Class 12 boards', text: 'Physics, chemistry and maths. IIT admission asks for 75% overall (65% for SC, ST and PwD), or a place in the board’s top 20 percentile.' },
  { title: 'JEE Main', text: 'A three-hour computer test, held in two sessions, usually January and April. The better score counts. NITs and IIITs admit through it.' },
  { title: 'JEE Advanced', text: 'For about 2.5 lakh top candidates from JEE Main. Two compulsory papers of three hours each, on the same day.' },
  { title: 'JoSAA counselling', text: 'Students list the colleges and branches they want. Seats at the 23 IITs are given in rounds, by rank.' },
]

// SAMPLE: match to your labs
export const labs = [
  { id: 'physics', name: 'Physics', text: 'Pendulums, lenses, circuits and magnets. Students measure first and read the law afterwards.', kit: 'Optics benches, circuit boards, vernier and screw gauges' },
  { id: 'chemistry', name: 'Chemistry', text: 'Titrations, salt analysis and crystals, with goggles on and a teacher at every bench.', kit: 'Fume hood, burettes, safety shower, first-aid station' },
  { id: 'biology', name: 'Biology', text: 'Onion skin, pond water, leaf sections. A first look down a microscope is hard to forget.', kit: 'Compound microscopes, prepared slides, models' },
  { id: 'computer', name: 'Computer', text: 'From drawing with code in Class 6 to Python projects in Class 12. Mock JEE tests run here too.', kit: 'One computer per student, filtered internet' },
  { id: 'robotics', name: 'Robotics', text: 'Build it, program it, watch it miss, fix it. Teams work towards the yearly science fair.', kit: 'Motor and sensor kits, microcontrollers, hand tools' },
]

// SAMPLE: match to your grounds. ids are tied to the drawing in Playground.jsx
export const sports = [
  { id: 'track', name: 'Running track', text: 'Sprints, relays and the sports day march past.' },
  { id: 'field', name: 'Cricket and football', text: 'One big grass field, shared by season.' },
  { id: 'basketball', name: 'Basketball', text: 'A full hard court with evening lights.' },
  { id: 'volleyball', name: 'Volleyball and throwball', text: 'Two-sided court, used by every house team.' },
  { id: 'kabaddi', name: 'Kabaddi and kho-kho', text: 'Soft ground, loud supporters.' },
  { id: 'kids', name: 'Little ones’ play area', text: 'Slides, swings and sand, fenced and always supervised.' },
]

// month is 1 to 12. Without a day, only the month is shown.
// National days are real dates; items without a day are SAMPLE.
export const events = [
  { month: 1, day: 26, name: 'Republic Day', kind: 'National', text: 'Flag hoisting, parade and patriotic songs.' },
  { month: 2, day: 28, name: 'National Science Day', kind: 'Science', text: 'Students run the labs and explain their projects to parents.' },
  { month: 6, day: 21, name: 'International Yoga Day', kind: 'Sports', text: 'The whole school on the field, early in the morning.' },
  { month: 8, day: 15, name: 'Independence Day', kind: 'National', text: 'Flag hoisting, speeches and sweets.' },
  { month: 9, day: 5, name: 'Teachers’ Day', kind: 'Culture', text: 'Senior students take the classes for a day.' },
  { month: 11, day: 14, name: 'Children’s Day', kind: 'Culture', text: 'Games, a fancy-dress show and no homework.' },
  { month: 12, name: 'Annual Day', kind: 'Culture', text: 'Dance, drama and prizes on the main stage.' },
  { month: 12, name: 'Sports Day', kind: 'Sports', text: 'Four houses, one trophy.' },
]

// SAMPLE
export const culture = [
  ['Classical dance', 'Kuchipudi and Bharatanatyam, from first steps to stage.'],
  ['Folk dance', 'Kolatam, Bathukamma and dances from other states.'],
  ['Music', 'Vocal, keyboard, tabla and a school choir.'],
  ['Theatre', 'Street plays, mime and one big production a year.'],
  ['Art and craft', 'Painting, clay, paper and festival rangoli.'],
  ['Public speaking', 'Debate, elocution and quiz in three languages.'],
]

// SAMPLE: x and y place each stop on the 600 × 400 map. Every route ends at school.
export const busRoutes = [
  { name: 'Route 1', area: 'Station side', stops: [
    { name: 'Railway Station', time: '7:20', x: 60, y: 330 },
    { name: 'Market Road', time: '7:30', x: 170, y: 330 },
    { name: 'Clock Tower', time: '7:40', x: 170, y: 215 },
    { name: 'Temple Street', time: '7:50', x: 320, y: 215 },
    { name: 'School', time: '8:10', x: 470, y: 110 } ] },
  { name: 'Route 2', area: 'Lake side', stops: [
    { name: 'Lake View Colony', time: '7:15', x: 540, y: 350 },
    { name: 'Water Tank', time: '7:28', x: 400, y: 350 },
    { name: 'Park Gate', time: '7:40', x: 400, y: 270 },
    { name: 'Hospital Junction', time: '7:55', x: 540, y: 220 },
    { name: 'School', time: '8:10', x: 470, y: 110 } ] },
  { name: 'Route 3', area: 'Highway side', stops: [
    { name: 'Highway Toll', time: '7:10', x: 60, y: 60 },
    { name: 'Green Meadows', time: '7:25', x: 60, y: 150 },
    { name: 'Bus Stand', time: '7:40', x: 210, y: 150 },
    { name: 'Library Road', time: '7:55', x: 290, y: 60 },
    { name: 'School', time: '8:10', x: 470, y: 110 } ] },
]

// SAMPLE: list only what your buses really have
export const busSafety = [
  'GPS tracking on every bus',
  'A woman attendant on every route',
  'Verified drivers and speed limits',
  'First-aid box and fire extinguisher on board',
]
