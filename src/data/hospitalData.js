// =========================================================================
// Real Data & Content from https://abcbirthcare.com/
// ABC Advanced Birth Care Hospital, Khammam, Telangana
// =========================================================================

export const hospitalStats = [
  { value: 19, suffix: '+', label: 'Years Clinical Experience' },
  { value: 7, suffix: '', label: 'Centres of Excellence' },
  { value: 24, suffix: '/7', label: 'Emergency & Level-III NICU' },
  { value: 300, suffix: '+', label: 'Beds (Arogya Hospital Network)' }
];

export const careServices = [
  {
    id: 'maternal-fetal-medicine',
    number: '01',
    title: 'Maternal & Fetal Medicine',
    shortDesc: 'High-risk pregnancy care, from preconception planning to safe delivery, led by qualified obstetric subspecialists.',
    bullets: [
      'Pre-pregnancy counselling & risk assessment',
      'Advanced 3D/4D fetal anomaly scans',
      'Gestational diabetes & pre-eclampsia management'
    ],
    fullDesc: 'Every high-risk pregnancy deserves meticulous vigilance. Our Maternal & Fetal Medicine team monitors maternal health, fetal growth milestones, placental health, and handles complex obstetric scenarios with round-the-clock emergency surgical readiness.',
    specs: [
      'High-resolution pregnancy ultrasound & non-invasive prenatal screening (NIPT)',
      'Specialized care for twin/multiple pregnancies and recurrent loss',
      'Continuous maternal-fetal telemetry and Doppler blood flow studies',
      'Evidence-based normal delivery pathways with immediate emergency OT backup',
      'Seamless coordination with in-house Level-III Neonatal Intensive Care Unit'
    ],
    highlight: true
  },
  {
    id: 'neonatology-nicu',
    number: '02',
    title: 'Neonatology & Level-III NICU',
    shortDesc: 'Advanced intensive care for premature and critically ill newborns, staffed 24/7 by dedicated neonatologists and pediatric critical nurses.',
    bullets: [
      '24/7 In-house neonatologist coverage',
      'Advanced incubators & gentle respiratory ventilation',
      'Kangaroo mother care & family bonding suites'
    ],
    fullDesc: 'Designed for the newborns who need it most, our Level-III NICU in Khammam provides state-of-the-art life support, silent micro-preemie incubators, and specialized neonatal critical care from the moment of birth.',
    specs: [
      'Advanced neonatal incubators with neurodevelopmental noise/light dampening',
      'High-frequency ventilation and surfactant administration protocols',
      'Kangaroo Mother Care (KMC) zones to promote essential parent-baby bonding',
      '24/7 dedicated neonatologist bedside presence',
      'Structured post-discharge developmental follow-up clinics'
    ]
  },
  {
    id: 'fertility-reproductive',
    number: '03',
    title: 'Fertility & Reproductive Medicine',
    shortDesc: 'Helping families begin with evidence-based fertility care, empathetic consultations, and advanced reproductive technology.',
    bullets: [
      'Comprehensive couple fertility workups',
      'Ovulation induction & follicular monitoring',
      'Laparoscopic & hysteroscopic fertility enhancement'
    ],
    fullDesc: 'Navigating fertility challenges requires clinical expertise combined with deep emotional warmth. Led by experienced fertility specialists, we create individualized diagnostic and treatment roadmaps for aspiring parents.',
    specs: [
      'Advanced hormonal assays and semen analysis diagnostics',
      'Sonohysterography and tubal patency evaluation',
      'Minimally invasive corrective surgery for endometriosis and uterine polyps',
      'Targeted follicular tracking and lifestyle conditioning guidance',
      'Transparent, compassionate guidance at every milestone'
    ]
  },
  {
    id: 'laparoscopic-surgery',
    number: '04',
    title: 'Laparoscopic & Hysteroscopy',
    shortDesc: 'Minimally invasive gynaecological surgical expertise ensuring faster recovery, minimal pain, and tiny keyhole incisions.',
    bullets: [
      'Keyhole hysterectomy & fibroid removal',
      'Ovarian cystectomy & endometriosis excision',
      'Day-care diagnostic & operative hysteroscopy'
    ],
    fullDesc: 'Our advanced minimally invasive surgical unit delivers world-class gynaecological procedures through micro-incisions, allowing patients to walk comfortably and return home with minimal disruption to their daily lives.',
    specs: [
      'High-definition 4K laparoscopic imaging towers',
      'Keyhole surgery for uterine fibroids, ovarian cysts, and pelvic adhesions',
      'Diagnostic and operative hysteroscopy for abnormal uterine bleeding',
      'Significantly reduced post-operative hospital stay and minimal scarring',
      'Experienced surgical directors with thousands of successful procedures'
    ]
  },
  {
    id: 'paediatrics-picu',
    number: '05',
    title: 'Paediatrics & 24/7 PICU',
    shortDesc: 'Comprehensive care for your child’s healthy growth, milestone tracking, immunization schedules, and around-the-clock pediatric emergency care.',
    bullets: [
      'Full childhood vaccination schedule on time',
      'Growth, developmental & nutritional tracking',
      '24/7 Dedicated Paediatric Intensive Care (PICU)'
    ],
    fullDesc: 'From toddlerhood through adolescence, our paediatricians partner with parents to ensure every child thrives. With dedicated in-house PICU beds, we are prepared for pediatric respiratory crises, fevers, and acute infections.',
    specs: [
      'Universal vaccination suite stocked with temperature-controlled vaccines',
      'Growth and developmental milestone assessments at each visit',
      'Pediatric emergency stabilization and PICU monitoring',
      'Childhood asthma, allergy, and nutritional clinics',
      'Compassionate nursing care designed to put young children at ease'
    ]
  },
  {
    id: 'womens-health',
    number: '06',
    title: 'Women’s Health & Gynaecology',
    shortDesc: 'Complete gynaecological care for every stage of a woman’s life — adolescence, reproductive years, menopause, and beyond.',
    bullets: [
      'Routine Pap smear & cervical cancer screening',
      'Menopause clinic & hormonal balance guidance',
      'Cosmetic gynaecology & pelvic floor wellness'
    ],
    fullDesc: 'Women deserve dedicated care that evolves with their needs. We offer confidential gynaecological assessments, preventive health screenings, menstrual disorder clinics, and compassionate menopause support.',
    specs: [
      'Comprehensive Well-Woman annual health screening packages',
      'Adolescent health and irregular cycle management clinics',
      'Pelvic floor physiotherapy and postpartum urinary wellness',
      'Confidential consultation for cosmetic and functional gynaecology',
      'Plain-language medical counseling involving you in every health decision'
    ]
  }
];

export const doctors = [
  {
    name: 'Dr. Sabitha Ramineni',
    role: 'Senior Consultant Obstetrician, Gynaecologist & Laparoscopic Surgeon',
    qualification: 'MBBS, DGO, FMAS · Reg. No. 51482',
    desc: '19 years of clinical experience. Specialises in high-risk obstetrics, complex gynaecological laparoscopic surgery, and cosmetic gynaecology. Former senior consultant at Ankura Hospital and Avani Hospital, Khammam.',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80',
    specialty: 'Obstetrics, Laparoscopy & Cosmetic Gynaecology',
    badge: '19 Yrs Experience'
  },
  {
    name: 'Dr. Vennela Kanuri',
    role: 'Consultant Obstetrician, Gynaecologist & Fertility Specialist',
    qualification: 'MS (OBG), FMAS, Diploma in Cosmetic Gynaecology (ICCG) · Reg. No. 65745',
    desc: '12 years of clinical experience. Specialises in reproductive medicine, fertility solutions, laparoscopic surgery, normal delivery promotion, and cosmetic gynaecological care.',
    image: 'https://images.unsplash.com/photo-1594824813511-205e4fa01948?auto=format&fit=crop&w=600&q=80',
    specialty: 'Fertility & Reproductive Medicine',
    badge: '12 Yrs Experience'
  },
  {
    name: 'Dr. U. T. Gita Meghana',
    role: 'Consultant Paediatrician & Neonatologist',
    qualification: 'MD Paediatrics, Fellowship in Neonatology · Reg. No. TSMC/FMR/31240',
    desc: 'Fellowship-trained neonatologist dedicated to premature infant survival, Level-III NICU care, neonatal neurodevelopment, child immunisation, and compassionate pediatric outpatient care.',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
    specialty: 'Level-III NICU & Neonatology',
    badge: 'Fellowship in Neonatology'
  }
];

export const packages = [
  {
    id: 'maternity',
    title: 'Maternity Care Package',
    subtitle: 'One Transparent Pregnancy & Delivery Plan',
    desc: 'Structured antenatal visits, ultrasound pregnancy scans, blood tests, painless delivery suite, and pediatrician hospital care — bundled into one clear, transparent package with no hidden costs.',
    features: [
      'Comprehensive trimester antenatal doctor check-ups',
      'Routine pregnancy ultrasounds & fetal scans',
      'Normal delivery or Caesarean section hospital stay',
      'Immediate pediatric newborn assessment and vaccination',
      'Lactation counseling & postnatal mother care'
    ],
    popular: true
  },
  {
    id: 'well-woman',
    title: 'Well-Woman Health Check',
    subtitle: 'Annual Screening for Every Life Stage',
    desc: 'Thorough preventive gynaecological screening designed to evaluate reproductive health, hormonal balance, cervical screening, breast wellness, and overall vitality.',
    features: [
      'Consultation with senior gynaecologist',
      'Pap smear cervical cytology screening',
      'Pelvic ultrasound examination',
      'Thyroid & complete metabolic panel',
      'Personalized lifestyle & nutrition roadmap'
    ],
    popular: false
  },
  {
    id: 'child-wellness',
    title: 'Child Wellness Package',
    subtitle: 'First-Year Growth & Vaccination Plan',
    desc: 'Ensure your baby hits every developmental milestone with scheduled pediatrician check-ins, WHO/IAP standard vaccinations, and pediatric nutrition guidance.',
    features: [
      'Complete childhood immunization schedule',
      'Monthly height, weight & head circumference tracking',
      'Motor and cognitive developmental screening',
      'Weaning and nutritional counseling',
      'Direct line to pediatric nurse helpline'
    ],
    popular: false
  }
];

export const testimonials = [
  {
    quote: "When I was expecting my first baby, having Dr. Sabitha Ramineni guide us gave our entire family incredible peace of mind. The hospital rooms in Khammam are so clean, and the nursing staff supported my normal delivery with immense patience.",
    author: "Lakshmi & Srinivas R.",
    context: "Khammam, Telangana · Normal Delivery"
  },
  {
    quote: "Our baby boy was born at 33 weeks and needed immediate respiratory care. Dr. Gita Meghana and the Level-III NICU team cared for him day and night. Today our son is thriving and completely healthy. ABC Hospital is truly a blessing.",
    author: "Kavitha & Rajesh M.",
    context: "Khammam, Telangana · NICU Family"
  },
  {
    quote: "After two years of trying, Dr. Vennela Kanuri's compassionate fertility guidance made our parenthood dream a reality. Everything from tests, ultrasound, and pharmacy happened under one roof without running around.",
    author: "Swapna & Ramesh V.",
    context: "Khammam, Telangana · Fertility & Maternity"
  }
];

export const faqs = [
  {
    question: "Where is ABC Advanced Birth Care Hospital located and what are the timings?",
    answer: "ABC Hospital is located at 6-2-70/1, Bonakal Road, Jammibanda, Khammam, Telangana – 507001. Outpatient (OPD) clinics run Monday to Saturday. Emergency, Labour Delivery Suites, and Level-III NICU services operate 24 hours a day, 7 days a week."
  },
  {
    question: "How do I book an appointment with Dr. Sabitha Ramineni or Dr. Vennela Kanuri?",
    answer: "You can book directly by calling our 24/7 hospital reception at +91 70758 00414, 98484 50414, or 92984 50414. Our front desk will confirm your appointment slot and advise on doctor availability."
  },
  {
    question: "How does ABC Hospital support normal delivery?",
    answer: "We actively encourage and support physiological normal delivery whenever clinically safe for mother and baby. We provide gentle labor breathing coaching, walking labor support, antenatal conditioning, and 24/7 dedicated in-house obstetrician presence with continuous fetal telemetry."
  },
  {
    question: "What newborn intensive care facilities are available at ABC?",
    answer: "ABC Hospital houses an advanced Level-III Neonatal Intensive Care Unit (NICU) and Paediatric Intensive Care Unit (PICU) equipped with high-tech incubators, phototherapy, advanced neonatal ventilation, and 24/7 coverage by fellowship-trained neonatologists."
  },
  {
    question: "How is ABC Hospital connected to Arogya Hospitals Khammam?",
    answer: "ABC Advanced Birth Care is the specialized mother & child hospital of the Arogya Hospitals family, Khammam. Established in 2016, Arogya has expanded into a 300-bed healthcare network across 1,20,000 sq ft with advanced diagnostic laboratories, pharmacies, and surgical emergency capabilities."
  },
  {
    question: "Do you assist with health insurance and cashless claims?",
    answer: "Yes, our dedicated Insurance & TPA desk assists with cashless pre-authorization and documentation for major health insurance providers and government health schemes. Bring your policy card to our front desk for immediate assistance."
  }
];

export const contactInfo = {
  hospitalName: "ABC Advanced Birth Care Hospital",
  tagline: "Expert care for life's most important beginnings.",
  parentGroup: "Arogya Hospitals, Khammam",
  phonePrimary: "+91 70758 00414",
  phoneSecondary: "98484 50414",
  phoneEmergency: "92984 50414",
  email: "arogyahealthcityllp@gmail.com",
  address: "6-2-70/1, Bonakal Road, Jammibanda, Khammam, Telangana – 507001",
  opdTimings: "Mon – Sat",
  emergencyTimings: "24/7 Every Day (108 Ambulance Ready)",
  googleMapsUrl: "https://maps.google.com/?q=ABC+Advanced+Birth+Care+Hospital+Khammam"
};
