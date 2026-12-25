/**
 * Central editable content & media configuration for Lifein Multispeciality Hospital.
 *
 * HOW TO UPDATE MEDIA LATER:
 * 1. Director Photos: Place director-1.jpg, director-2.jpg, director-3.jpg in /public/images/
 *    and set the `photo` field below to '/images/director-1.jpg', etc.
 * 2. Gallery Strip Photos (Pages 5–6): Replace /public/images/gallery-1.jpg through gallery-6.jpg.
 * 3. Medical Infrastructure Photos (Pages 6 & 8): Replace /public/images/infra-*.jpg.
 * 4. Instagram Reels (Pages 7–8): Paste the official Instagram Reel URL into `instagramUrl`
 *    (e.g., 'https://www.instagram.com/reel/XXXXXXXXX/'). Clicking that card will automatically
 *    open the Reel on Instagram in a new browser tab. Optional: add a `thumbnail` image path too.
 */

export const HOSPITAL_INFO = {
  name: 'Lifein Multispeciality Hospital',
  shortLocation: 'Rahuri, District Ahilyanagar',
  address:
    'Near Pandhari Mangal Karyalaya, Malharwadi Road, Taluka Rahuri, District Ahilyanagar, Maharashtra',
  emergencyHelpline: '9370392531',
  enquiryPhones: ['9370392531', '9822433064', '8381091975'],
  appointmentDesk: '9356086120',
  tpaDesk: '9356086120',
  email: '', // Add official hospital email here when available (renders mailto: link automatically)
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Lifein+Multispeciality+Hospital+Malharwadi+Road+Rahuri+Maharashtra',
  socialLinks: {
    instagram: 'https://www.instagram.com/', // Replace with official hospital Instagram handle URL
    facebook: 'https://www.facebook.com/', // Replace with official hospital Facebook page URL
    googleMaps:
      'https://www.google.com/maps/search/?api=1&query=Lifein+Multispeciality+Hospital+Malharwadi+Road+Rahuri+Maharashtra',
  },
  copyright: '© 2026 Lifein Multispeciality Hospital, Rahuri. All rights reserved.',
  footerTagline: '24×7 Emergency Care • Rahuri, Maharashtra',
};

export const HERO_QUICK_LINKS = [
  { label: 'Medical Facilities', labelMr: 'वैद्यकीय सुविधा', to: '/#facilities' },
  { label: 'Departments', labelMr: 'विभाग', to: '/#departments' },
  { label: '24×7 Emergency', labelMr: '२४×७ आपत्कालीन सेवा', to: '/#emergency' },
  { label: 'Govt. Schemes', labelMr: 'शासकीय योजना', to: '/#schemes' },
];

export const FACILITIES = [
  {
    id: 'icu',
    title: 'Intensive Care Unit (ICU)',
    accent: 'blue',
    icon: 'monitor',
  },
  {
    id: 'emergency',
    title: 'Accident & Emergency Treatment',
    accent: 'orange',
    icon: 'emergency',
  },
  {
    id: 'xray',
    title: 'X-Ray Facility',
    accent: 'navy',
    icon: 'xray',
  },
  {
    id: 'sonography',
    title: 'Sonography',
    accent: 'orange',
    icon: 'waves',
  },
  {
    id: 'dialysis',
    title: 'Kidney Dialysis Unit',
    accent: 'blue',
    icon: 'droplet',
  },
  {
    id: 'placeholder',
    title: '[Additional Facility — Editable Placeholder]',
    accent: 'orange',
    icon: 'plus',
    isPlaceholder: true,
  },
];

export const DEPARTMENTS = [
  {
    number: '01',
    slug: 'general-medicine',
    name: 'General Medicine',
    subtitle: 'Internal Medicine & Adult Care',
    credentials: 'MD (General Medicine) • Physician Consultation',
    description:
      'Comprehensive care for acute illnesses, diabetes, hypertension, infections, and ICU support.',
    headerColor: 'blue',
    icon: 'stethoscope',
    highlights: [
      'Adult outpatient & inpatient consultations',
      'Management of diabetes, hypertension, and chronic conditions',
      'Evaluation of fevers, infections, and respiratory illnesses',
      'Coordinated intensive care & emergency stabilisation support',
    ],
  },
  {
    number: '02',
    slug: 'orthopaedics',
    name: 'Orthopaedics',
    subtitle: 'Bone, Joint & Fracture Care',
    credentials: 'MS (Orthopaedics) • Specialist Consultation',
    description:
      'Evaluation and surgical or non-surgical care for fractures, arthritis, and joint disorders.',
    headerColor: 'orange',
    icon: 'bone',
    highlights: [
      'Fracture assessment, casting, and surgical fixation',
      'Joint pain, arthritis, and spine evaluation',
      'Sports injury and ligament care',
      'Post-operative rehabilitation coordination',
    ],
  },
  {
    number: '03',
    slug: 'cardiology',
    name: 'Cardiology',
    subtitle: 'Cardiac Evaluation & Heart Care',
    credentials: 'MD, DM (Cardiology) • Specialist Consultation',
    description:
      'Heart health check-ups, hypertension management, and preventive cardiac consultations.',
    headerColor: 'navy',
    icon: 'heart',
    highlights: [
      'Preventive cardiac screening and risk evaluation',
      'Blood pressure & lipid management',
      'Acute chest pain stabilisation and emergency care',
      'Long-term follow-up for cardiac patients',
    ],
  },
  {
    number: '04',
    slug: 'neurology',
    name: 'Neurology',
    subtitle: 'Brain, Spine & Nerve Care',
    credentials: 'DM / DNB (Neurology) • Specialist Consultation',
    description:
      'Comprehensive evaluation for stroke, migraine, epilepsy, spine, and nerve disorders.',
    headerColor: 'blue',
    icon: 'brain',
    highlights: [
      'Stroke assessment and emergency stabilization support',
      'Migraine, headache, and vertigo management',
      'Epilepsy and seizure disorder care',
      'Evaluation of spine, neuropathy, and nerve disorders',
    ],
  },
  {
    number: '05',
    slug: 'polytrauma',
    name: 'Polytrauma',
    subtitle: 'Accident & Multi-Injury Care',
    credentials: '24×7 Trauma Team • Critical Stabilization',
    description:
      'Immediate coordinated care for road accidents, multiple fractures, and severe trauma.',
    headerColor: 'orange',
    icon: 'ambulance',
    highlights: [
      'Round-the-clock emergency trauma reception',
      'Coordinated multi-injury stabilisation protocols',
      'Rapid access to digital X-ray & imaging support',
      'Direct ICU and surgical backup when needed',
    ],
  },
  {
    number: '06',
    slug: 'nephrology',
    name: 'Nephrology',
    subtitle: 'Kidney Care & Dialysis Support',
    credentials: 'DM / DNB (Nephrology) • Renal Specialist',
    description:
      'Diagnosis and long-term management of kidney disorders alongside in-house dialysis.',
    headerColor: 'navy',
    icon: 'droplets',
    highlights: [
      'Evaluation of acute and chronic kidney conditions',
      'In-house kidney dialysis unit support',
      'Electrolyte and renal hypertension management',
      'Ongoing follow-up and nutrition guidance',
    ],
  },
  {
    number: '07',
    slug: 'general-surgery',
    name: 'General Surgery',
    subtitle: 'Surgical Care & Procedures',
    credentials: 'MS (General Surgery) • Surgical Consultation',
    description:
      'Safe, modern surgical care for abdominal, hernia, appendix, and emergency cases.',
    headerColor: 'blue',
    icon: 'scissors',
    highlights: [
      'Abdominal, hernia, and appendix surgical evaluations',
      'Emergency surgical consultation and procedures',
      'Pre-operative assessment and post-operative recovery care',
      'Coordinated inpatient monitoring and pain management',
    ],
  },
  {
    number: '08',
    slug: 'radiology',
    name: 'Radiology',
    subtitle: 'Diagnostic Imaging & Scans',
    credentials: 'MD / DMRD (Radiology) • In-House Imaging',
    description:
      'Accurate digital X-ray and sonography imaging for timely clinical diagnosis.',
    headerColor: 'orange',
    icon: 'scan',
    highlights: [
      'In-house digital X-ray facility',
      'Diagnostic ultrasound & sonography services',
      'Rapid reporting for emergency and trauma patients',
      'Coordinated imaging support across all departments',
    ],
  },
  {
    number: '09',
    slug: 'gastroenterology',
    name: 'Gastroenterology',
    subtitle: 'Digestive & Liver Care',
    credentials: 'DM / DNB (Gastroenterology) • Specialist Care',
    description:
      'Evaluation and treatment for acidity, liver, stomach, and digestive disorders.',
    headerColor: 'navy',
    icon: 'activity',
    highlights: [
      'Care for acidity, gastritis, and abdominal pain',
      'Liver and gallbladder condition evaluation',
      'Chronic digestive disorder management',
      'Integrated support with pathology and imaging',
    ],
  },
  {
    number: '10',
    slug: 'pathology',
    name: 'Pathology',
    subtitle: 'Clinical Laboratory & Diagnostics',
    credentials: 'MD (Pathology) • In-House Lab',
    description:
      'Reliable blood tests, biochemistry, and clinical pathology reports for fast treatment.',
    headerColor: 'blue',
    icon: 'flask',
    highlights: [
      'Comprehensive blood tests and hematology panels',
      'Biochemistry and organ-function screening',
      'Clinical pathology reports for timely diagnosis',
      'Fast turnaround for emergency & ICU patients',
    ],
  },
];

export const GOVT_SCHEMES = [
  {
    id: 'pmjay',
    code: 'PMJAY',
    description:
      'Pradhan Mantri Jan Arogya Yojana — cashless inpatient and surgical care for eligible beneficiaries.',
    theme: 'blue',
  },
  {
    id: 'mjpjay',
    code: 'MJPJAY',
    description:
      'Mahatma Jyotiba Phule Jan Arogya Yojana — Maharashtra state health assurance for eligible families.',
    theme: 'orange',
  },
];

export const INSURANCE_PARTNERS = [
  'MD India',
  'Paramount',
  'Health India TPA',
  'Health Insurance TPA',
  'Raksha TPA',
  'Medi Assist',
  'MedSave',
  'Vipul MedCorp TPA',
  'Good Health TPA',
  'Family Health (FHPL)',
  'Star Health',
  'SBI Life Insurance',
  'Reliance Health Insurance',
  'Vidal Health',
  'Bajaj Allianz',
  'New India Insurance',
  'Oriental India Insurance',
  'United India Insurance',
];

export const DIRECTORS = [
  {
    number: '01',
    name: 'Dr. Dhananjay Shivajirao Pansambal',
    designation: 'Founder',
    bio: 'A visionary leader in farming, business and social welfare, honoured with Maharashtra Bhushan and Rashtriya Bhushan awards.',
    photo: '/images/directors/director-founder.webp',
    initials: 'DP',
    placeholderLabel: 'Director 01 Photo',
  },
  {
    number: '02',
    name: 'Dr. Prajakt Sandeep Hiwale',
    designation: 'Managing Director – Lifein Hospital',
    bio: 'Dr. Prajakt Hiwale is an experienced ICU Intensivist, dedicated to advanced critical care, patient well-being and compassionate treatment.',
    photo: '/images/directors/director-managing-1.webp',
    initials: 'PH',
    placeholderLabel: 'Director 02 Photo',
  },
  {
    number: '03',
    name: 'Dr. Vrushali Ganesh Shelke',
    designation: 'Managing Director – Lifein Hospital',
    bio: 'Dr. Vrushali Shelke brings 16+ years of expertise in accounting and administration, with 10+ prestigious awards recognising her professional excellence.',
    photo: '/images/directors/director-managing-2.webp',
    initials: 'VS',
    placeholderLabel: 'Director 03 Photo',
  },
];

/**
 * Replaceable Hospital Photo Gallery Strip (Pages 5 & 6)
 * Positioned between the Doctors/Directors section and Medical Infrastructure.
 * To use your actual photos, replace /public/images/gallery-1.jpg through gallery-6.jpg.
 */
export const GALLERY_STRIP_IMAGES = [
  {
    id: 'gallery-1',
    src: '/images/gallery-1.jpg',
    alt: 'Doctors consulting with patient in bright hospital ward',
    caption: 'Doctor & Patient Consultation',
  },
  {
    id: 'gallery-2',
    src: '/images/gallery-2.jpg',
    alt: 'Specialist physician in hospital corridor',
    caption: 'Dedicated Medical Team',
  },
  {
    id: 'gallery-3',
    src: '/images/gallery-3.jpg',
    alt: 'Doctor reviewing digital patient records at desk',
    caption: 'Modern Clinical Review',
  },
  {
    id: 'gallery-4',
    src: '/images/gallery-4.jpg',
    alt: 'Surgical care team in modern operating theatre',
    caption: 'Surgical Excellence',
  },
  {
    id: 'gallery-5',
    src: '/images/gallery-5.jpg',
    alt: 'Nurse caring for recovering inpatient',
    caption: 'Attentive Nursing Care',
  },
  {
    id: 'gallery-6',
    src: '/images/gallery-6.jpg',
    alt: 'Healthcare staff assisting in hospital ward',
    caption: 'Round-the-Clock Support',
  },
];

/**
 * Hospital Highlights — Official Instagram Reels
 *
 * Central reusable data array. To add, remove, or replace a Reel later,
 * simply edit the objects below without modifying the component.
 *
 * Fields:
 * - id: Unique Reel identifier (also matches Instagram shortcode)
 * - instagramUrl: Official Instagram Reel URL (opens in a new tab)
 * - coverImage: Local cover/thumbnail image inside /public/images/
 * - title: Optional short title displayed for accessibility & hover caption
 */
export const HOSPITAL_HIGHLIGHTS_REELS = [
  {
    id: 'DgG4ybusGA0',
    instagramUrl: 'https://www.instagram.com/reel/DgG4ybusGA0/',
    coverImage: '/images/reel-1.jpg',
    title: 'Inside Lifein Hospital',
  },
  {
    id: 'DfcM187gZEw',
    instagramUrl: 'https://www.instagram.com/reel/DfcM187gZEw/',
    coverImage: '/images/reel-2.jpg',
    title: 'Lifein Hospital Rahuri',
  },
  {
    id: 'DgXbBofgkou',
    instagramUrl: 'https://www.instagram.com/reel/DgXbBofgkou/',
    coverImage: '/images/reel-3.jpg',
    title: 'Our Healthcare Team',
  },
  {
    id: 'Dg4CCmGgNDE',
    instagramUrl: 'https://www.instagram.com/reel/Dg4CCmGgNDE/',
    coverImage: '/images/reel-4.jpg',
    title: 'Patient Care & Treatment',
  },
  {
    id: 'Dg7eLS_Tv93',
    instagramUrl: 'https://www.instagram.com/reel/Dg7eLS_Tv93/',
    coverImage: '/images/reel-5.jpg',
    title: 'Ambulance Lakshmi Pujan',
  },
  {
    id: 'DhPLYktgATA',
    instagramUrl: 'https://www.instagram.com/reel/DhPLYktgATA/',
    coverImage: '/images/reel-6.jpg',
    title: 'Free Healthcare Service',
  },
];

// Kept exported for backwards compatibility with any existing references
export const INSTAGRAM_REELS = HOSPITAL_HIGHLIGHTS_REELS;

export const MEDICAL_INFRASTRUCTURE = [
  {
    number: '01',
    title: 'X-Ray Facility',
    image: '/images/infra-xray.jpg',
    alt: 'Digital X-Ray diagnostic facility at Lifein Hospital',
  },
  {
    number: '02',
    title: 'Sonography',
    image: '/images/infra-sonography.jpg',
    alt: 'Modern sonography and ultrasound room at Lifein Hospital',
  },
  {
    number: '03',
    title: 'ICU Care',
    image: '/images/infra-icu.jpg',
    alt: 'Intensive Care Unit ward at Lifein Hospital',
  },
  {
    number: '04',
    title: 'Accident & Emergency',
    image: '/images/infra-emergency.jpg',
    alt: '24x7 Accident and Emergency bay at Lifein Hospital',
  },
  {
    number: '05',
    title: 'Kidney Dialysis Unit',
    image: '/images/infra-dialysis.jpg',
    alt: 'Kidney dialysis unit at Lifein Hospital',
  },
];

/**
 * Patient Reviews combined from PDF Page 6 (slide 1) and Page 8 (slide 2).
 */
export const PATIENT_REVIEW_SLIDES = [
  [
    {
      initials: 'MS',
      name: 'Meena Shinde',
      meta: '',
      quote:
        'Hospital was so also good an hospital doctors and staff very lovely. I also recommend to life in multi speciality hospital rahuri',
      tone: 'blue',
    },
    {
      initials: 'DR',
      name: 'DRx Yogesh Solat',
      meta: '',
      quote:
        "It's very good hospital surrounding near places, It's open 24 hour's service available, any type of patients are cure easily such as poisoning,snake bite, road accident, heart attack (MI)..all emergency service available, MD Medicine and MS Surgeon available 24 hour's",
      tone: 'orange',
    },
    {
      initials: 'MP',
      name: 'Manoj Parole',
      meta: '',
      quote:
        'Very nice hospital clean hospital staff is great in hospital and totally free hospital Rahuri ❤️❤️❤️',
      tone: 'blue',
    },
  ],
  [
    {
      initials: 'SK',
      name: 'Sneha Kulkarni',
      meta: 'Orthopaedic Care • Rahuri, Ahilyanagar',
      quote:
        'When my father needed urgent orthopaedic surgery after a fall, the doctors at Lifein guided us clearly from X-ray to recovery. The nursing staff was attentive day and night.',
      tone: 'blue',
    },
    {
      initials: 'RD',
      name: 'Rajendra Deshmukh',
      meta: '24×7 Emergency & ICU • Malharwadi Road, Rahuri',
      quote:
        'During a late-night medical emergency, the 24×7 trauma team stabilised my brother immediately without any delay. Having reliable ICU care right here in Rahuri gave our family immense relief.',
      tone: 'orange',
    },
    {
      initials: 'MP',
      name: 'Meena Pawar',
      meta: 'Cashless PMJAY Support • Taluka Rahuri',
      quote:
        "The insurance and PMJAY desk handled all paperwork smoothly so we could focus completely on my mother's dialysis and treatment. Everything was transparent, clean, and affordable.",
      tone: 'blue',
    },
  ],
];
