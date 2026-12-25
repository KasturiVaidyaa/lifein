/**
 * Centralized English (en) and Marathi (mr) translation dictionary
 * for the entire Lifein Multispeciality Hospital website.
 *
 * Proper nouns (brand name, doctor names, official insurance/TPA company names,
 * reviewer names, phone numbers, URLs) are intentionally preserved cleanly.
 */

export const TRANSLATIONS = {
  en: {
    pageTitle: 'Lifein Multispeciality Hospital — Rahuri',
    brand: {
      name: 'Lifein Multispeciality Hospital',
      shortLocation: 'Rahuri, District Ahilyanagar',
      address:
        'Near Pandhari Mangal Karyalaya, Malharwadi Road, Taluka Rahuri, District Ahilyanagar, Maharashtra',
      copyright: '© 2026 Lifein Multispeciality Hospital, Rahuri. All rights reserved.',
      footerTagline: '24×7 Emergency Care • Rahuri, Maharashtra',
    },
    nav: {
      home: 'Home',
      aboutUs: 'About Us',
      medicalFacilities: 'Medical Facilities',
      departments: 'Departments',
      cashlessInsuranceTpa: 'Cashless Insurance & TPA Desk',
      instagramReels: 'Instagram Reels',
      bookAppointment: 'Book Appointment',
      emergencyPrefix: 'Emergency:',
      mainNavAria: 'Main navigation',
      mobileNavAria: 'Mobile navigation',
      toggleMenuAria: 'Toggle navigation menu',
      logoHomeAria: 'Lifein Multispeciality Hospital Home',
    },
    toggle: {
      buttonText: 'मराठी',
      ariaLabel: 'Switch website language to Marathi',
      title: 'मराठी मध्ये पहा',
    },
    hero: {
      eyebrow: 'MULTISPECIALITY HOSPITAL',
      titleStart: 'Your Health.',
      titleBlue: "Lifein's",
      titleOrange: 'Priority.',
      tagline:
        'Free and Quality Healthcare, Modern medical facilities and round-the-clock emergency support, all under one roof in Rahuri.',
      bookAppointment: 'Book Appointment',
      exploreDepartments: 'Explore Departments',
      bookVisit: 'Book Visit',
      doctorImageAlt: 'Doctor wearing white coat and stethoscope',
      quickLinks: {
        '/#facilities': 'Medical Facilities',
        '/#departments': 'Departments',
        '/#emergency': '24×7 Emergency',
        '/#schemes': 'Govt. Schemes',
      },
    },
    emergency: {
      title: '24×7 Emergency Medical Services',
      subtitle: 'Immediate accident, trauma, and critical care support in Rahuri.',
      helpline: 'Emergency Helpline',
      callNow: 'Call Now',
    },
    facilities: {
      title: 'Healthcare Facilities Under One Roof',
      subtitle: 'In-house diagnostics, critical care, trauma response, and renal dialysis.',
      items: {
        icu: 'Intensive Care Unit (ICU)',
        emergency: 'Accident & Emergency Treatment',
        xray: 'X-Ray Facility',
        sonography: 'Sonography',
        dialysis: 'Kidney Dialysis Unit',
        placeholder: '[Additional Facility — Editable Placeholder]',
      },
    },
    departments: {
      title: 'Our Medical Departments',
      subtitle: 'Dedicated specialist care across ten core medical and surgical departments.',
      explore: 'Explore',
      items: {
        'general-medicine': {
          name: 'General Medicine',
          subtitle: 'Internal Medicine & Adult Care',
          credentials: 'MD (General Medicine) • Physician Consultation',
          description:
            'Comprehensive care for acute illnesses, diabetes, hypertension, infections, and ICU support.',
          highlights: [
            'Adult outpatient & inpatient consultations',
            'Management of diabetes, hypertension, and chronic conditions',
            'Evaluation of fevers, infections, and respiratory illnesses',
            'Coordinated intensive care & emergency stabilisation support',
          ],
        },
        orthopaedics: {
          name: 'Orthopaedics',
          subtitle: 'Bone, Joint & Fracture Care',
          credentials: 'MS (Orthopaedics) • Specialist Consultation',
          description:
            'Evaluation and surgical or non-surgical care for fractures, arthritis, and joint disorders.',
          highlights: [
            'Fracture assessment, casting, and surgical fixation',
            'Joint pain, arthritis, and spine evaluation',
            'Sports injury and ligament care',
            'Post-operative rehabilitation coordination',
          ],
        },
        cardiology: {
          name: 'Cardiology',
          subtitle: 'Cardiac Evaluation & Heart Care',
          credentials: 'MD, DM (Cardiology) • Specialist Consultation',
          description:
            'Heart health check-ups, hypertension management, and preventive cardiac consultations.',
          highlights: [
            'Preventive cardiac screening and risk evaluation',
            'Blood pressure & lipid management',
            'Acute chest pain stabilisation and emergency care',
            'Long-term follow-up for cardiac patients',
          ],
        },
        neurology: {
          name: 'Neurology',
          subtitle: 'Brain, Spine & Nerve Care',
          credentials: 'DM / DNB (Neurology) • Specialist Consultation',
          description:
            'Comprehensive evaluation for stroke, migraine, epilepsy, spine, and nerve disorders.',
          highlights: [
            'Stroke assessment and emergency stabilization support',
            'Migraine, headache, and vertigo management',
            'Epilepsy and seizure disorder care',
            'Evaluation of spine, neuropathy, and nerve disorders',
          ],
        },
        polytrauma: {
          name: 'Polytrauma',
          subtitle: 'Accident & Multi-Injury Care',
          credentials: '24×7 Trauma Team • Critical Stabilization',
          description:
            'Immediate coordinated care for road accidents, multiple fractures, and severe trauma.',
          highlights: [
            'Round-the-clock emergency trauma reception',
            'Coordinated multi-injury stabilisation protocols',
            'Rapid access to digital X-ray & imaging support',
            'Direct ICU and surgical backup when needed',
          ],
        },
        nephrology: {
          name: 'Nephrology',
          subtitle: 'Kidney Care & Dialysis Support',
          credentials: 'DM / DNB (Nephrology) • Renal Specialist',
          description:
            'Diagnosis and long-term management of kidney disorders alongside in-house dialysis.',
          highlights: [
            'Evaluation of acute and chronic kidney conditions',
            'In-house kidney dialysis unit support',
            'Electrolyte and renal hypertension management',
            'Ongoing follow-up and nutrition guidance',
          ],
        },
        'general-surgery': {
          name: 'General Surgery',
          subtitle: 'Surgical Care & Procedures',
          credentials: 'MS (General Surgery) • Surgical Consultation',
          description:
            'Safe, modern surgical care for abdominal, hernia, appendix, and emergency cases.',
          highlights: [
            'Abdominal, hernia, and appendix surgical evaluations',
            'Emergency surgical consultation and procedures',
            'Pre-operative assessment and post-operative recovery care',
            'Coordinated inpatient monitoring and pain management',
          ],
        },
        radiology: {
          name: 'Radiology',
          subtitle: 'Diagnostic Imaging & Scans',
          credentials: 'MD / DMRD (Radiology) • In-House Imaging',
          description:
            'Accurate digital X-ray and sonography imaging for timely clinical diagnosis.',
          highlights: [
            'In-house digital X-ray facility',
            'Diagnostic ultrasound & sonography services',
            'Rapid reporting for emergency and trauma patients',
            'Coordinated imaging support across all departments',
          ],
        },
        gastroenterology: {
          name: 'Gastroenterology',
          subtitle: 'Digestive & Liver Care',
          credentials: 'DM / DNB (Gastroenterology) • Specialist Care',
          description:
            'Evaluation and treatment for acidity, liver, stomach, and digestive disorders.',
          highlights: [
            'Care for acidity, gastritis, and abdominal pain',
            'Liver and gallbladder condition evaluation',
            'Chronic digestive disorder management',
            'Integrated support with pathology and imaging',
          ],
        },
        pathology: {
          name: 'Pathology',
          subtitle: 'Clinical Laboratory & Diagnostics',
          credentials: 'MD (Pathology) • In-House Lab',
          description:
            'Reliable blood tests, biochemistry, and clinical pathology reports for fast treatment.',
          highlights: [
            'Comprehensive blood tests and hematology panels',
            'Biochemistry and organ-function screening',
            'Clinical pathology reports for timely diagnosis',
            'Fast turnaround for emergency & ICU patients',
          ],
        },
      },
    },
    schemes: {
      titlePrefix: 'Treatment Available Under',
      titleAccent: 'Government Health Schemes',
      subtitle:
        'Eligible patients can receive free medical treatment and medicines at our hospital under applicable government healthcare schemes.',
      items: {
        pmjay:
          'Pradhan Mantri Jan Arogya Yojana — cashless inpatient and surgical care for eligible beneficiaries.',
        mjpjay:
          'Mahatma Jyotiba Phule Jan Arogya Yojana — Maharashtra state health assurance for eligible families.',
      },
    },
    completeCare: {
      title: 'Complete Care, All in One Place',
      subtitle:
        'From essential medical facilities to emergency support, Lifein is committed to accessible healthcare in Rahuri.',
      card1Title: 'Cashless Insurance Support',
      card1Desc:
        'Dedicated TPA and health insurance desk for smooth cashless hospitalisation and claim assistance.',
      viewInsurance: 'View Insurance',
      fullPage: 'Full Page',
      card2Title: '24×7 Emergency Support',
      card2Desc: 'Immediate medical assistance for accidents and emergencies.',
      card3Title: 'Government Healthcare Support',
      card3Desc:
        'Free treatment and medicines for eligible patients under applicable government schemes.',
    },
    insurance: {
      title: 'Cashless Insurance & TPA Desk',
      subtitle:
        'Empanelled health insurance companies and Third Party Administrators (TPAs) supported at Lifein Hospital.',
      tpaDeskLabel: 'TPA Desk:',
      back: 'Back',
      empanelledTitle: 'Empanelled Insurance Companies & TPAs',
      partnersBadge: '18 Partners • All Cashless Facilities Available',
      docsLabel: 'Documents Required for Cashless Admission',
      docsText:
        "Patient's Aadhaar Card / Photo ID • Health Insurance Policy Copy or E-Card • Doctor's Admission Advice & Previous Investigation Reports",
      enquireBtn: 'Enquire at Desk',
      enquirySubject: 'Cashless Insurance / TPA Enquiry',
    },
    schedule: {
      title: 'Schedule Your Consultation',
      subtitle: 'Call our appointment desk or request a visit online.',
      appointmentDesk: 'Appointment Desk',
      bookAppointment: 'Book Appointment',
    },
    contact: {
      title: "We're Here to Help.",
      subtitle: 'Visit us or get in touch with our hospital team.',
      findUs: 'FIND US',
      contact: 'CONTACT',
      hospitalEnquiries: 'Hospital Enquiries',
      appointmentDesk: 'Appointment Desk',
      getDirections: 'Get Directions',
      emailLabel: 'Email:',
    },
    map: {
      sectionAria: 'Hospital Location and Emergency Helpline',
      pinAria: 'Open Lifein Multispeciality Hospital location in Google Maps',
      pinLabel: 'Lifein Hospital, Rahuri',
      city: 'Rahuri',
      road: 'Malharwadi Road',
      localRoad: 'Local Road',
      localMarket: 'Local Market',
      taluka: 'Taluka Rahuri',
    },
    footer: {
      contactAndAppointments: 'Contact & Appointments',
      emergencyAndGeneral: 'Emergency & General:',
      appointmentDesk: 'Appointment Desk:',
      quickLinks: 'Quick Links',
      home: 'Home',
      aboutUs: 'About Us',
      medicalFacilities: 'Medical Facilities',
      departments: 'Departments',
      cashlessInsurance: 'Cashless Insurance',
      hospitalReels: 'Hospital Reels',
      instagram: 'Instagram',
      facebook: 'Facebook',
      googleMaps: 'Google Maps',
    },
    about: {
      title: 'About Us',
      subheading: 'A New Chapter of Healthcare in Rahuri Begins Here!',
      paragraph1:
        'Lifein Multi Speciality Hospital is committed to bringing quality, comprehensive, and affordable healthcare closer to the community. With modern medical facilities, dedicated healthcare professionals, and a compassionate approach, we strive to provide reliable medical care in a safe and comfortable environment. Our focus is on patient well-being, clinical excellence, and making quality treatment accessible to everyone.',
      paragraph2:
        'Making healthcare accessible and affordable is at the heart of our commitment. Through government healthcare scheme support and health insurance facilities, we aim to reduce financial barriers and help eligible patients and their families receive the medical care they need. At Lifein, every patient is treated with care, every concern is valued, and every life matters.',
      quote: '“Your Health, Our Commitment. Your Life, Our Priority.”',
    },
    directors: {
      title: 'A Message from Our Directors',
      quoteBox:
        'At Lifein Multispeciality Hospital, we believe that quality healthcare should be accessible to everyone. Our vision is to provide dependable medical care, modern facilities and compassionate support to every patient. We remain committed to taking a new chapter of healthcare forward in Rahuri.',
      items: {
        '01': {
          designation: 'Founder',
          bio: 'A visionary leader in farming, business and social welfare, honoured with Maharashtra Bhushan and Rashtriya Bhushan awards.',
          placeholderLabel: 'Director 01 Photo',
        },
        '02': {
          designation: 'Managing Director – Lifein Hospital',
          bio: 'Dr. Prajakt Hiwale is an experienced ICU Intensivist, dedicated to advanced critical care, patient well-being and compassionate treatment.',
          placeholderLabel: 'Director 02 Photo',
        },
        '03': {
          designation: 'Managing Director – Lifein Hospital',
          bio: 'Dr. Vrushali Shelke brings 16+ years of expertise in accounting and administration, with 10+ prestigious awards recognising her professional excellence.',
          placeholderLabel: 'Director 03 Photo',
        },
      },
    },
    highlights: {
      eyebrow: 'Official Reels',
      titleStart: 'Hospital',
      titleAccent: 'Highlights',
      tapHint: 'Tap any reel to watch on Instagram',
      watchAriaPrefix: 'Watch',
      watchAriaSuffix: 'on Instagram (opens in a new tab)',
      watchGenericAria: 'Watch Instagram Reel (opens in a new tab)',
      coverAltFallback: 'Lifein Hospital Instagram Reel cover',
      titles: {
        DgG4ybusGA0: 'Inside Lifein Hospital',
        DfcM187gZEw: 'Lifein Hospital Rahuri',
        DgXbBofgkou: 'Our Healthcare Team',
        Dg4CCmGgNDE: 'Patient Care & Treatment',
        Dg7eLS_Tv93: 'Ambulance Lakshmi Pujan',
        DhPLYktgATA: 'Free Healthcare Service',
      },
    },
    gallery: {
      sectionAria: 'Hospital Care Gallery',
      viewPhotoPrefix: 'View gallery photo:',
      placeholderSuffix: '(Placeholder)',
      captions: {
        'gallery-1': 'Doctor & Patient Consultation',
        'gallery-2': 'Dedicated Medical Team',
        'gallery-3': 'Modern Clinical Review',
        'gallery-4': 'Surgical Excellence',
        'gallery-5': 'Attentive Nursing Care',
        'gallery-6': 'Round-the-Clock Support',
      },
    },
    reelsStrip: {
      sectionAria: 'Hospital Instagram Reels',
      label: 'Instagram Reels',
      prevAria: 'Previous reel',
      nextAria: 'Next reel',
      comingSoonSuffix: '(Instagram link coming soon)',
      openOnInstagram: 'Open',
      onInstagram: 'on Instagram',
      comingSoonMessage: 'Official Instagram Reel link will be added soon.',
    },
    infrastructure: {
      title: 'Medical Infrastructure',
      subtitle: 'Equipped with five core diagnostic, emergency, and critical care units.',
      items: {
        '01': {
          title: 'X-Ray Facility',
          alt: 'Digital X-Ray diagnostic facility at Lifein Hospital',
        },
        '02': {
          title: 'Sonography',
          alt: 'Modern sonography and ultrasound room at Lifein Hospital',
        },
        '03': {
          title: 'ICU Care',
          alt: 'Intensive Care Unit ward at Lifein Hospital',
        },
        '04': {
          title: 'Accident & Emergency',
          alt: '24x7 Accident and Emergency bay at Lifein Hospital',
        },
        '05': {
          title: 'Kidney Dialysis Unit',
          alt: 'Kidney dialysis unit at Lifein Hospital',
        },
      },
    },
    reviews: {
      prefix: 'Patient',
      accent: 'Reviews',
      subtitle: 'Real experiences shared by patients and families cared for at Lifein Hospital.',
      pagesAria: 'Patient review pages',
      showPageAria: 'Show review page',
      slides: [
        [
          {
            meta: '',
            quote:
              'Hospital was so also good an hospital doctors and staff very lovely. I also recommend to life in multi speciality hospital rahuri',
          },
          {
            meta: '',
            quote:
              "It's very good hospital surrounding near places, It's open 24 hour's service available, any type of patients are cure easily such as poisoning,snake bite, road accident, heart attack (MI)..all emergency service available, MD Medicine and MS Surgeon available 24 hour's",
          },
          {
            meta: '',
            quote:
              'Very nice hospital clean hospital staff is great in hospital and totally free hospital Rahuri ❤️❤️❤️',
          },
        ],
        [
          {
            meta: 'Orthopaedic Care • Rahuri, Ahilyanagar',
            quote:
              'When my father needed urgent orthopaedic surgery after a fall, the doctors at Lifein guided us clearly from X-ray to recovery. The nursing staff was attentive day and night.',
          },
          {
            meta: '24×7 Emergency & ICU • Malharwadi Road, Rahuri',
            quote:
              'During a late-night medical emergency, the 24×7 trauma team stabilised my brother immediately without any delay. Having reliable ICU care right here in Rahuri gave our family immense relief.',
          },
          {
            meta: 'Cashless PMJAY Support • Taluka Rahuri',
            quote:
              "The insurance and PMJAY desk handled all paperwork smoothly so we could focus completely on my mother's dialysis and treatment. Everything was transparent, clean, and affordable.",
          },
        ],
      ],
    },
    departmentDetail: {
      notFoundTitle: 'Department Not Found',
      notFoundDesc: 'The medical department you are looking for could not be found.',
      backToAll: 'Back to All Departments',
      allDepartments: 'All Medical Departments',
      departmentLabel: 'Department',
      bookAppointment: 'Book Appointment',
      overview: 'Overview',
      overviewExtra: (deptName) =>
        `At Lifein Multispeciality Hospital, Rahuri, our ${deptName} department works alongside in-house diagnostics, critical care, and emergency teams to provide dependable, coordinated patient care.`,
      keyCareAreas: 'Key Care Areas',
      needConsultation: 'Need a Consultation?',
      needConsultationDesc:
        'Speak directly with our appointment desk to confirm specialist availability and visiting hours.',
      appointmentDesk: 'Appointment Desk',
      requestVisit: 'Request Visit',
      otherDepartments: 'Other Departments',
      explore: 'Explore',
    },
    modal: {
      title: 'Book an Appointment',
      subtitle: 'Lifein Multispeciality Hospital, Rahuri',
      closeAria: 'Close appointment dialog',
      submittedTitle: 'Appointment Request Noted',
      submittedPrefix: 'Thank you,',
      submittedSuffix:
        '. To confirm your slot immediately, please call our Appointment Desk directly.',
      callDeskPrefix: 'Call Desk:',
      closeWindow: 'Close window',
      directDeskLabel: 'Direct Appointment Desk',
      callNow: 'Call Now',
      patientName: 'Patient Name *',
      patientNamePlaceholder: 'Full name',
      phoneNumber: 'Phone Number *',
      phonePlaceholder: '10-digit mobile',
      department: 'Department',
      generalEnquiry: 'General Enquiry',
      preferredDate: 'Preferred Date',
      briefReason: 'Brief Reason / Message (optional)',
      briefReasonPlaceholder: 'Any specific symptom or enquiry...',
      cancel: 'Cancel',
      submit: 'Request Appointment',
      disclaimerPrefix: 'No online payment or backend storage is used. For emergencies, call',
      disclaimerSuffix: '.',
      insuranceEnquiryOption: 'Cashless Insurance / TPA Enquiry',
    },
  },

  mr: {
    pageTitle: 'लाईफइन मल्टीस्पेशालिटी हॉस्पिटल — राहुरी',
    brand: {
      name: 'लाईफइन मल्टीस्पेशालिटी हॉस्पिटल',
      shortLocation: 'राहुरी, जिल्हा अहिल्यानगर',
      address: 'पंढरी मंगल कार्यालयाजवळ, मल्हारवाडी रोड, तालुका राहुरी, जिल्हा अहिल्यानगर, महाराष्ट्र',
      copyright: '© २०२६ लाईफइन मल्टीस्पेशालिटी हॉस्पिटल, राहुरी. सर्व हक्क राखीव.',
      footerTagline: '२४×७ आपत्कालीन सेवा • राहुरी, महाराष्ट्र',
    },
    nav: {
      home: 'मुख्यपृष्ठ',
      aboutUs: 'आमच्याबद्दल',
      medicalFacilities: 'वैद्यकीय सुविधा',
      departments: 'विभाग',
      cashlessInsuranceTpa: 'कॅशलेस विमा आणि टीपीए डेस्क',
      instagramReels: 'इन्स्टाग्राम रील्स',
      bookAppointment: 'अपॉइंटमेंट घ्या',
      emergencyPrefix: 'आपत्कालीन:',
      mainNavAria: 'मुख्य नेव्हिगेशन',
      mobileNavAria: 'मोबाईल नेव्हिगेशन',
      toggleMenuAria: 'मेनू उघडा किंवा बंद करा',
      logoHomeAria: 'लाईफइन मल्टीस्पेशालिटी हॉस्पिटल मुख्यपृष्ठ',
    },
    toggle: {
      buttonText: 'EN',
      ariaLabel: 'वेबसाईटची भाषा इंग्रजीमध्ये बदला',
      title: 'Switch to English',
    },
    hero: {
      eyebrow: 'मल्टीस्पेशालिटी हॉस्पिटल',
      titleStart: 'तुमचे आरोग्य.',
      titleBlue: 'लाईफइनचे',
      titleOrange: 'प्राधान्य.',
      tagline:
        'मोफत आणि दर्जेदार आरोग्य सेवा, आधुनिक वैद्यकीय सुविधा आणि २४×७ आपत्कालीन मदत — सर्व काही राहुरीमध्ये एकाच छताखाली.',
      bookAppointment: 'अपॉइंटमेंट घ्या',
      exploreDepartments: 'विभाग पहा',
      bookVisit: 'भेट निश्चित करा',
      doctorImageAlt: 'पांढरा कोट आणि स्टेथोस्कोप घातलेले डॉक्टर',
      quickLinks: {
        '/#facilities': 'वैद्यकीय सुविधा',
        '/#departments': 'विभाग',
        '/#emergency': '२४×७ आपत्कालीन सेवा',
        '/#schemes': 'शासकीय योजना',
      },
    },
    emergency: {
      title: '२४×७ आपत्कालीन वैद्यकीय सेवा',
      subtitle: 'राहुरीमध्ये तात्काळ अपघात, ट्रॉमा आणि अतिदक्षता सेवा उपलब्ध.',
      helpline: 'आपत्कालीन हेल्पलाइन',
      callNow: 'कॉल करा',
    },
    facilities: {
      title: 'एकाच छताखाली वैद्यकीय सुविधा',
      subtitle: 'इन-हाऊस निदान, अतिदक्षता, ट्रॉमा प्रतिसाद आणि किडनी डायलिसिस सुविधा.',
      items: {
        icu: 'अतिदक्षता विभाग (ICU)',
        emergency: 'अपघात व आपत्कालीन उपचार',
        xray: 'एक्स-रे सुविधा',
        sonography: 'सोनोग्राफी',
        dialysis: 'किडनी डायलिसिस युनिट',
        placeholder: '[अतिरिक्त सुविधा — संपादनयोग्य जागा]',
      },
    },
    departments: {
      title: 'आमचे वैद्यकीय विभाग',
      subtitle: 'दहा प्रमुख वैद्यकीय आणि शस्त्रक्रिया विभागांमध्ये समर्पित तज्ज्ञ उपचार.',
      explore: 'अधिक पहा',
      items: {
        'general-medicine': {
          name: 'जनरल मेडिसिन',
          subtitle: 'अंतर्गत औषधोपचार आणि प्रौढ काळजी',
          credentials: 'MD (जनरल मेडिसिन) • तज्ज्ञ सल्लामसलत',
          description:
            'तीव्र आजार, मधुमेह, उच्च रक्तदाब, संसर्ग आणि अतिदक्षता (ICU) आधारासाठी सर्वसमावेशक उपचार.',
          highlights: [
            'प्रौढांसाठी बाह्यरुग्ण व आंतररुग्ण सल्लामसलत',
            'मधुमेह, उच्च रक्तदाब आणि जुनाट आजारांचे व्यवस्थापन',
            'ताप, संसर्ग आणि श्वसनविकारांची तपासणी व उपचार',
            'समन्वित अतिदक्षता (ICU) आणि आपत्कालीन स्थिरीकरण सेवा',
          ],
        },
        orthopaedics: {
          name: 'ऑर्थोपेडिक्स (अस्थिरोग)',
          subtitle: 'हाडे, सांधे आणि फ्रॅक्चर उपचार',
          credentials: 'MS (ऑर्थोपेडिक्स) • तज्ज्ञ सल्लामसलत',
          description:
            'फ्रॅक्चर, संधिवात आणि सांध्यांच्या विकारांसाठी शस्त्रक्रियेसह व शस्त्रक्रियेशिवाय उपचार.',
          highlights: [
            'फ्रॅक्चर तपासणी, प्लास्टर आणि शस्त्रक्रिया उपचार',
            'सांधेदुखी, संधिवात आणि पाठीच्या कण्याची तपासणी',
            'क्रीडा दुखापत व अस्थिबंधन (लिगामेंट) उपचार',
            'शस्त्रक्रियेनंतर पुनर्वसन मार्गदर्शन',
          ],
        },
        cardiology: {
          name: 'कार्डियोलॉजी (हृदयरोग)',
          subtitle: 'हृदय तपासणी आणि हृदयरोग उपचार',
          credentials: 'MD, DM (कार्डियोलॉजी) • तज्ज्ञ सल्लामसलत',
          description:
            'हृदयाची आरोग्य तपासणी, उच्च रक्तदाब व्यवस्थापन आणि प्रतिबंधात्मक हृदय सल्लामसलत.',
          highlights: [
            'प्रतिबंधात्मक हृदय तपासणी आणि जोखीम मूल्यांकन',
            'रक्तदाब आणि कोलेस्ट्रॉलचे नियंत्रण',
            'तीव्र छातीत दुखण्यावर तात्काळ स्थिरीकरण व आपत्कालीन उपचार',
            'हृदयरुग्णांसाठी दीर्घकालीन पाठपुरावा व मार्गदर्शन',
          ],
        },
        neurology: {
          name: 'न्यूरोलॉजी (मेंदू व मज्जातंतू)',
          subtitle: 'मेंदू, मणका आणि मज्जातंतू उपचार',
          credentials: 'DM / DNB (न्यूरोलॉजी) • तज्ज्ञ सल्लामसलत',
          description:
            'पक्षाघात (स्ट्रोक), मायग्रेन, अपस्मार, मणका आणि मज्जातंतू विकारांसाठी सर्वसमावेशक तपासणी.',
          highlights: [
            'पक्षाघात (स्ट्रोक) मूल्यांकन आणि आपत्कालीन स्थिरीकरण सेवा',
            'मायग्रेन, डोकेदुखी आणि चक्कर येण्याचे व्यवस्थापन',
            'अपस्मार (मिरगी) आणि फिट्सच्या आजारावर उपचार',
            'मणका, न्यूरोपॅथी आणि मज्जातंतू विकारांची तपासणी',
          ],
        },
        polytrauma: {
          name: 'पॉलिट्रॉमा',
          subtitle: 'अपघात आणि बहु-इजा उपचार',
          credentials: '२४×७ ट्रॉमा टीम • तात्काळ स्थिरीकरण',
          description:
            'रस्ते अपघात, अनेक फ्रॅक्चर आणि गंभीर दुखापतींसाठी तात्काळ समन्वित उपचार.',
          highlights: [
            '२४×७ आपत्कालीन ट्रॉमा सेवा व तात्काळ प्रतिसाद',
            'बहु-इजा स्थिरीकरणासाठी समन्वित उपचार प्रणाली',
            'डिजिटल एक्स-रे आणि इमेजिंग सेवेची त्वरित उपलब्धता',
            'गरजेनुसार थेट अतिदक्षता (ICU) आणि शस्त्रक्रिया सहाय्य',
          ],
        },
        nephrology: {
          name: 'नेफ्रोलॉजी (मूत्रपिंड विकार)',
          subtitle: 'किडनी काळजी आणि डायलिसिस सहाय्य',
          credentials: 'DM / DNB (नेफ्रोलॉजी) • मूत्रपिंड तज्ज्ञ',
          description:
            'इन-हाऊस डायलिसिस सुविधेसह किडनी विकारांचे निदान आणि दीर्घकालीन व्यवस्थापन.',
          highlights: [
            'तीव्र आणि जुनाट किडनी आजारांची तपासणी व निदान',
            'इन-हाऊस किडनी डायलिसिस युनिटची सुविधा',
            'इलेक्ट्रोलाइट आणि मूत्रपिंडजन्य रक्तदाबाचे नियंत्रण',
            'नियमित पाठपुरावा आणि आहारविषयक मार्गदर्शन',
          ],
        },
        'general-surgery': {
          name: 'जनरल सर्जरी (शस्त्रक्रिया)',
          subtitle: 'शस्त्रक्रिया उपचार आणि प्रक्रिया',
          credentials: 'MS (जनरल सर्जरी) • शस्त्रक्रिया सल्लामसलत',
          description:
            'पोटाचे आजार, हर्निया, अपेंडिक्स आणि आपत्कालीन रुग्णांसाठी सुरक्षित व आधुनिक शस्त्रक्रिया.',
          highlights: [
            'पोट, हर्निया आणि अपेंडिक्ससाठी शस्त्रक्रिया मूल्यांकन',
            'आपत्कालीन शस्त्रक्रिया सल्लामसलत आणि उपचार',
            'शस्त्रक्रियेपूर्वीची तपासणी व नंतरची पुनर्प्राप्ती काळजी',
            'आंतररुग्ण देखरेख आणि वेदना व्यवस्थापन',
          ],
        },
        radiology: {
          name: 'रेडिओलॉजी (इमेजिंग)',
          subtitle: 'निदान इमेजिंग आणि स्कॅन',
          credentials: 'MD / DMRD (रेडिओलॉजी) • इन-हाऊस इमेजिंग',
          description:
            'वेळेवर व अचूक निदानासाठी आधुनिक डिजिटल एक्स-रे आणि सोनोग्राफी सुविधा.',
          highlights: [
            'इन-हाऊस डिजिटल एक्स-रे सुविधा',
            'निदान अल्ट्रासाउंड आणि सोनोग्राफी सेवा',
            'आपत्कालीन व ट्रॉमा रुग्णांसाठी त्वरित अहवाल',
            'सर्व विभागांसाठी समन्वित इमेजिंग सहाय्य',
          ],
        },
        gastroenterology: {
          name: 'गॅस्ट्रोएन्टेरोलॉजी (पचनसंस्था)',
          subtitle: 'पचन आणि यकृत उपचार',
          credentials: 'DM / DNB (गॅस्ट्रोएन्टेरोलॉजी) • तज्ज्ञ सेवा',
          description:
            'अॅसिडिटी, यकृत, पोट आणि पचनसंस्थेच्या विकारांची तपासणी व उपचार.',
          highlights: [
            'अॅसिडिटी, गॅस्ट्रायटिस आणि पोटदुखीवर उपचार',
            'यकृत व पित्ताशयाच्या आजारांची तपासणी',
            'जुनाट पचन विकारांचे व्यवस्थापन',
            'पॅथॉलॉजी आणि इमेजिंगसह एकत्रित सहाय्य',
          ],
        },
        pathology: {
          name: 'पॅथॉलॉजी (प्रयोगशाळा)',
          subtitle: 'क्लिनिकल लॅबोरेटरी आणि निदान',
          credentials: 'MD (पॅथॉलॉजी) • इन-हाऊस लॅब',
          description:
            'वेगवान उपचारांसाठी विश्वसनीय रक्त तपासण्या, बायोकेमिस्ट्री आणि क्लिनिकल पॅथॉलॉजी अहवाल.',
          highlights: [
            'सर्वसमावेशक रक्त तपासण्या आणि हिमॅटोलॉजी पॅनेल',
            'बायोकेमिस्ट्री आणि अवयव-कार्य तपासणी',
            'अचूक निदानासाठी क्लिनिकल पॅथॉलॉजी अहवाल',
            'आपत्कालीन व अतिदक्षता रुग्णांसाठी त्वरित अहवाल',
          ],
        },
      },
    },
    schemes: {
      titlePrefix: 'शासकीय आरोग्य योजनांअंतर्गत',
      titleAccent: 'मोफत उपचार उपलब्ध',
      subtitle:
        'पात्र रुग्णांना लागू शासकीय आरोग्य योजनांअंतर्गत आमच्या रुग्णालयात मोफत वैद्यकीय उपचार आणि औषधे मिळू शकतात.',
      items: {
        pmjay:
          'प्रधानमंत्री जन आरोग्य योजना (PMJAY) — पात्र लाभार्थ्यांसाठी कॅशलेस आंतररुग्ण व शस्त्रक्रिया सेवा.',
        mjpjay:
          'महात्मा ज्योतिबा फुले जन आरोग्य योजना (MJPJAY) — पात्र कुटुंबांसाठी महाराष्ट्र राज्य आरोग्य सुरक्षा योजना.',
      },
    },
    completeCare: {
      title: 'संपूर्ण आरोग्य सेवा, एकाच ठिकाणी',
      subtitle:
        'आवश्यक वैद्यकीय सुविधांपासून आपत्कालीन मदतीपर्यंत, लाईफइन राहुरीमध्ये सुलभ आरोग्य सेवेसाठी कटिबद्ध आहे.',
      card1Title: 'कॅशलेस विमा सहाय्य',
      card1Desc:
        'सुलभ कॅशलेस रुग्णालय भरती आणि क्लेम सहाय्यासाठी स्वतंत्र टीपीए आणि आरोग्य विमा डेस्क.',
      viewInsurance: 'विमा तपशील पहा',
      fullPage: 'संपूर्ण पान',
      card2Title: '२४×७ आपत्कालीन सेवा',
      card2Desc: 'अपघात आणि आपत्कालीन परिस्थितीसाठी तात्काळ वैद्यकीय मदत.',
      card3Title: 'शासकीय आरोग्य सेवा सहाय्य',
      card3Desc: 'लागू शासकीय योजनांअंतर्गत पात्र रुग्णांसाठी मोफत उपचार आणि औषधे.',
    },
    insurance: {
      title: 'कॅशलेस विमा आणि टीपीए डेस्क',
      subtitle:
        'लाईफइन हॉस्पिटलमध्ये उपलब्ध असलेल्या पॅनलवरील आरोग्य विमा कंपन्या आणि थर्ड पार्टी अॅडमिनिस्ट्रेटर्स (TPAs).',
      tpaDeskLabel: 'टीपीए डेस्क:',
      back: 'मागे',
      empanelledTitle: 'पॅनलवरील विमा कंपन्या आणि टीपीए',
      partnersBadge: '१८ भागीदार • सर्व कॅशलेस सुविधा उपलब्ध',
      docsLabel: 'कॅशलेस प्रवेशासाठी आवश्यक कागदपत्रे',
      docsText:
        'रुग्णाचे आधार कार्ड / फोटो ओळखपत्र • आरोग्य विमा पॉलिसी प्रत किंवा ई-कार्ड • डॉक्टरांचा प्रवेश सल्ला आणि पूर्वीचे तपासणी अहवाल',
      enquireBtn: 'डेस्कवर चौकशी करा',
      enquirySubject: 'कॅशलेस विमा / टीपीए चौकशी',
    },
    schedule: {
      title: 'आपली सल्लामसलत निश्चित करा',
      subtitle: 'आमच्या अपॉइंटमेंट डेस्कला कॉल करा किंवा ऑनलाइन भेट नोंदवा.',
      appointmentDesk: 'अपॉइंटमेंट डेस्क',
      bookAppointment: 'अपॉइंटमेंट घ्या',
    },
    contact: {
      title: 'आम्ही मदतीसाठी सदैव तत्पर आहोत.',
      subtitle: 'आम्हाला भेट द्या किंवा आमच्या रुग्णालय टीमशी संपर्क साधा.',
      findUs: 'आमचा पत्ता',
      contact: 'संपर्क',
      hospitalEnquiries: 'रुग्णालय चौकशी',
      appointmentDesk: 'अपॉइंटमेंट डेस्क',
      getDirections: 'दिशानिर्देश पहा',
      emailLabel: 'ईमेल:',
    },
    map: {
      sectionAria: 'रुग्णालयाचे ठिकाण आणि आपत्कालीन हेल्पलाइन',
      pinAria: 'Google Maps वर लाईफइन मल्टीस्पेशालिटी हॉस्पिटलचे ठिकाण उघडा',
      pinLabel: 'लाईफइन हॉस्पिटल, राहुरी',
      city: 'राहुरी',
      road: 'मल्हारवाडी रोड',
      localRoad: 'स्थानिक रस्ता',
      localMarket: 'स्थानिक बाजारपेठ',
      taluka: 'तालुका राहुरी',
    },
    footer: {
      contactAndAppointments: 'संपर्क आणि अपॉइंटमेंट',
      emergencyAndGeneral: 'आपत्कालीन व सामान्य:',
      appointmentDesk: 'अपॉइंटमेंट डेस्क:',
      quickLinks: 'महत्त्वाच्या लिंक्स',
      home: 'मुख्यपृष्ठ',
      aboutUs: 'आमच्याबद्दल',
      medicalFacilities: 'वैद्यकीय सुविधा',
      departments: 'विभाग',
      cashlessInsurance: 'कॅशलेस विमा',
      hospitalReels: 'हॉस्पिटल रील्स',
      instagram: 'इन्स्टाग्राम',
      facebook: 'फेसबुक',
      googleMaps: 'गुगल मॅप्स',
    },
    about: {
      title: 'आमच्याबद्दल',
      subheading: 'राहुरीमध्ये आरोग्य सेवेचा एक नवा अध्याय सुरू!',
      paragraph1:
        'लाईफइन मल्टीस्पेशालिटी हॉस्पिटल समाजापर्यंत दर्जेदार, सर्वसमावेशक आणि परवडणारी आरोग्य सेवा पोहोचवण्यासाठी कटिबद्ध आहे. आधुनिक वैद्यकीय सुविधा, समर्पित आरोग्य व्यावसायिक आणि आपुलकीच्या दृष्टिकोनासह, आम्ही सुरक्षित व आरामदायक वातावरणात विश्वसनीय वैद्यकीय सेवा देण्याचा प्रयत्न करतो. रुग्णांचे कल्याण, उत्कृष्ट वैद्यकीय सेवा आणि सर्वांसाठी दर्जेदार उपचार सुलभ करणे हे आमचे मुख्य ध्येय आहे.',
      paragraph2:
        'आरोग्य सेवा सुलभ आणि परवडणारी बनवणे हे आमच्या बांधिलकीचे केंद्रस्थान आहे. शासकीय आरोग्य योजना व आरोग्य विमा सुविधांच्या माध्यमातून आर्थिक अडथळे कमी करून पात्र रुग्णांना आणि त्यांच्या कुटुंबियांना आवश्यक वैद्यकीय उपचार मिळवून देण्याचा आमचा प्रयत्न आहे. लाईफइनमध्ये प्रत्येक रुग्णाची काळजी घेतली जाते, प्रत्येक शंकेला महत्त्व दिले जाते आणि प्रत्येक आयुष्य अनमोल मानले जाते.',
      quote: '“तुमचे आरोग्य, आमची बांधिलकी. तुमचे आयुष्य, आमचे प्राधान्य.”',
    },
    directors: {
      title: 'आमच्या संचालकांचा संदेश',
      quoteBox:
        'लाईफइन मल्टीस्पेशालिटी हॉस्पिटलमध्ये आमचा विश्वास आहे की दर्जेदार आरोग्य सेवा प्रत्येकासाठी सुलभ असावी. प्रत्येक रुग्णाला विश्वसनीय वैद्यकीय उपचार, आधुनिक सुविधा आणि आपुलकीचा आधार देणे हीच आमची दृष्टी आहे. राहुरीमध्ये आरोग्य सेवेचा नवा अध्याय पुढे नेण्यासाठी आम्ही सदैव कटिबद्ध आहोत.',
      items: {
        '01': {
          designation: 'संस्थापक',
          bio: 'शेती, व्यवसाय आणि समाजकल्याण क्षेत्रातील दूरदर्शी नेतृत्व; महाराष्ट्र भूषण आणि राष्ट्रीय भूषण पुरस्कारांनी सन्मानित.',
          placeholderLabel: 'संचालक ०१ छायाचित्र',
        },
        '02': {
          designation: 'व्यवस्थापकीय संचालक – लाईफइन हॉस्पिटल',
          bio: 'डॉ. प्राजक्त हिवाळे हे अनुभवी ICU इंटेन्सिव्हिस्ट असून प्रगत अतिदक्षता सेवा, रुग्णकल्याण आणि आपुलकीच्या उपचारांसाठी समर्पित आहेत.',
          placeholderLabel: 'संचालक ०२ छायाचित्र',
        },
        '03': {
          designation: 'व्यवस्थापकीय संचालक – लाईफइन हॉस्पिटल',
          bio: 'डॉ. वृषाली शेळके यांना लेखा व प्रशासन क्षेत्रातील १६+ वर्षांचा अनुभव असून त्यांच्या व्यावसायिक उत्कृष्टतेबद्दल १०+ प्रतिष्ठित पुरस्कारांनी सन्मानित करण्यात आले आहे.',
          placeholderLabel: 'संचालक ०३ छायाचित्र',
        },
      },
    },
    highlights: {
      eyebrow: 'अधिकृत रील्स',
      titleStart: 'हॉस्पिटल',
      titleAccent: 'ठळक क्षण',
      tapHint: 'इन्स्टाग्रामवर पाहण्यासाठी कोणत्याही रीलवर क्लिक करा',
      watchAriaPrefix: 'पहा:',
      watchAriaSuffix: 'इन्स्टाग्रामवर (नवीन टॅबमध्ये उघडेल)',
      watchGenericAria: 'इन्स्टाग्राम रील पहा (नवीन टॅबमध्ये उघडेल)',
      coverAltFallback: 'लाईफइन हॉस्पिटल इन्स्टाग्राम रील कव्हर',
      titles: {
        DgG4ybusGA0: 'लाईफइन हॉस्पिटलमधील सेवा',
        DfcM187gZEw: 'लाईफइन हॉस्पिटल राहुरी',
        DgXbBofgkou: 'आमची आरोग्य टीम',
        Dg4CCmGgNDE: 'रुग्णसेवा आणि उपचार',
        Dg7eLS_Tv93: 'अॅम्ब्युलन्स लक्ष्मी पूजन',
        DhPLYktgATA: 'मोफत आरोग्य सेवा उपक्रम',
      },
    },
    gallery: {
      sectionAria: 'हॉस्पिटल सेवा गॅलरी',
      viewPhotoPrefix: 'गॅलरी छायाचित्र पहा:',
      placeholderSuffix: '(नमुना)',
      captions: {
        'gallery-1': 'डॉक्टर आणि रुग्ण सल्लामसलत',
        'gallery-2': 'समर्पित वैद्यकीय टीम',
        'gallery-3': 'आधुनिक वैद्यकीय तपासणी',
        'gallery-4': 'उत्कृष्ट शस्त्रक्रिया सेवा',
        'gallery-5': 'काळजीपूर्वक नर्सिंग सेवा',
        'gallery-6': '२४×७ आरोग्य सहाय्य',
      },
    },
    reelsStrip: {
      sectionAria: 'हॉस्पिटल इन्स्टाग्राम रील्स',
      label: 'इन्स्टाग्राम रील्स',
      prevAria: 'मागील रील',
      nextAria: 'पुढील रील',
      comingSoonSuffix: '(इन्स्टाग्राम लिंक लवकरच उपलब्ध)',
      openOnInstagram: 'उघडा',
      onInstagram: 'इन्स्टाग्रामवर',
      comingSoonMessage: 'अधिकृत इन्स्टाग्राम रील लिंक लवकरच जोडली जाईल.',
    },
    infrastructure: {
      title: 'वैद्यकीय पायाभूत सुविधा',
      subtitle: 'पाच प्रमुख निदान, आपत्कालीन आणि अतिदक्षता विभागांनी सुसज्ज.',
      items: {
        '01': {
          title: 'एक्स-रे सुविधा',
          alt: 'लाईफइन हॉस्पिटलमधील डिजिटल एक्स-रे निदान सुविधा',
        },
        '02': {
          title: 'सोनोग्राफी',
          alt: 'लाईफइन हॉस्पिटलमधील आधुनिक सोनोग्राफी व अल्ट्रासाउंड कक्ष',
        },
        '03': {
          title: 'अतिदक्षता (ICU) सेवा',
          alt: 'लाईफइन हॉस्पिटलमधील अतिदक्षता विभाग',
        },
        '04': {
          title: 'अपघात व आपत्कालीन सेवा',
          alt: 'लाईफइन हॉस्पिटलमधील २४×७ अपघात आणि आपत्कालीन विभाग',
        },
        '05': {
          title: 'किडनी डायलिसिस युनिट',
          alt: 'लाईफइन हॉस्पिटलमधील किडनी डायलिसिस युनिट',
        },
      },
    },
    reviews: {
      prefix: 'रुग्णांचे',
      accent: 'अभिप्राय',
      subtitle: 'लाईफइन हॉस्पिटलमध्ये उपचार घेतलेल्या रुग्ण व त्यांच्या कुटुंबियांचे खरे अनुभव.',
      pagesAria: 'रुग्ण अभिप्राय पाने',
      showPageAria: 'अभिप्राय पान पहा',
      slides: [
        [
          {
            meta: '',
            quote:
              'हॉस्पिटल खूप छान आहे. येथील डॉक्टर आणि कर्मचारी खूप प्रेमळ व सहकार्य करणारे आहेत. मी लाईफइन मल्टीस्पेशालिटी हॉस्पिटल राहुरीची नक्की शिफारस करते.',
          },
          {
            meta: '',
            quote:
              'जवळच्या परिसरातील खूप चांगले रुग्णालय आहे. येथे २४ तास सेवा उपलब्ध असून विषबाधा, सर्पदंश, रस्ते अपघात, हृदयविकाराचा झटका यांसारख्या सर्व आपत्कालीन रुग्णांवर सहज उपचार केले जातात. MD मेडिसिन आणि MS सर्जन २४ तास उपलब्ध आहेत.',
          },
          {
            meta: '',
            quote:
              'खूप छान व स्वच्छ रुग्णालय आहे. येथील कर्मचारी उत्कृष्ट आहेत आणि राहुरीत पात्र रुग्णांसाठी पूर्णपणे मोफत उपचार उपलब्ध आहेत ❤️❤️❤️',
          },
        ],
        [
          {
            meta: 'ऑर्थोपेडिक उपचार • राहुरी, अहिल्यानगर',
            quote:
              'पडल्यानंतर माझ्या वडिलांना तात्काळ हाडांच्या शस्त्रक्रियेची गरज होती. लाईफइनमधील डॉक्टरांनी एक्स-रेपासून बरे होईपर्यंत उत्तम मार्गदर्शन केले. नर्सिंग स्टाफ रात्रंदिवस काळजी घेत होता.',
          },
          {
            meta: '२४×७ आपत्कालीन व ICU • मल्हारवाडी रोड, राहुरी',
            quote:
              'रात्री उशिरा आलेल्या वैद्यकीय आपत्कालीन परिस्थितीत २४×७ ट्रॉमा टीमने कोणताही विलंब न करता माझ्या भावाला स्थिर केले. राहुरीतच अशी विश्वसनीय ICU सेवा असल्यामुळे आमच्या कुटुंबाला मोठा दिलासा मिळाला.',
          },
          {
            meta: 'कॅशलेस PMJAY सहाय्य • तालुका राहुरी',
            quote:
              'विमा आणि PMJAY डेस्कने सर्व कागदपत्रे सहज पूर्ण केली, त्यामुळे आम्ही पूर्णपणे माझ्या आईच्या डायलिसिस आणि उपचारांवर लक्ष केंद्रित करू शकलो. सर्व सेवा पारदर्शक, स्वच्छ आणि परवडणारी होती.',
          },
        ],
      ],
    },
    departmentDetail: {
      notFoundTitle: 'विभाग सापडला नाही',
      notFoundDesc: 'आपण शोधत असलेला वैद्यकीय विभाग उपलब्ध नाही.',
      backToAll: 'सर्व विभागांकडे परत जा',
      allDepartments: 'सर्व वैद्यकीय विभाग',
      departmentLabel: 'विभाग',
      bookAppointment: 'अपॉइंटमेंट घ्या',
      overview: 'आढावा',
      overviewExtra: (deptName) =>
        `लाईफइन मल्टीस्पेशालिटी हॉस्पिटल, राहुरी येथे आमचा ${deptName} विभाग विश्वसनीय व समन्वित रुग्णसेवा देण्यासाठी इन-हाऊस निदान, अतिदक्षता आणि आपत्कालीन टीमसोबत कार्य करतो.`,
      keyCareAreas: 'प्रमुख उपचार सेवा',
      needConsultation: 'सल्लामसलतीची गरज आहे का?',
      needConsultationDesc:
        'तज्ज्ञ डॉक्टरांची उपलब्धता आणि भेटीच्या वेळा जाणून घेण्यासाठी आमच्या अपॉइंटमेंट डेस्कशी थेट संपर्क साधा.',
      appointmentDesk: 'अपॉइंटमेंट डेस्क',
      requestVisit: 'भेट नोंदवा',
      otherDepartments: 'इतर विभाग',
      explore: 'अधिक पहा',
    },
    modal: {
      title: 'अपॉइंटमेंट घ्या',
      subtitle: 'लाईफइन मल्टीस्पेशालिटी हॉस्पिटल, राहुरी',
      closeAria: 'अपॉइंटमेंट खिडकी बंद करा',
      submittedTitle: 'अपॉइंटमेंट विनंती नोंदवली गेली',
      submittedPrefix: 'धन्यवाद,',
      submittedSuffix:
        '. आपली वेळ त्वरित निश्चित करण्यासाठी कृपया आमच्या अपॉइंटमेंट डेस्कवर थेट कॉल करा.',
      callDeskPrefix: 'डेस्कवर कॉल करा:',
      closeWindow: 'खिडकी बंद करा',
      directDeskLabel: 'थेट अपॉइंटमेंट डेस्क',
      callNow: 'कॉल करा',
      patientName: 'रुग्णाचे नाव *',
      patientNamePlaceholder: 'पूर्ण नाव',
      phoneNumber: 'मोबाईल क्रमांक *',
      phonePlaceholder: '१० अंकी मोबाईल क्रमांक',
      department: 'विभाग',
      generalEnquiry: 'सामान्य चौकशी',
      preferredDate: 'पसंतीची तारीख',
      briefReason: 'थोडक्यात कारण / संदेश (ऐच्छिक)',
      briefReasonPlaceholder: 'कोणतेही लक्षण किंवा चौकशी...',
      cancel: 'रद्द करा',
      submit: 'अपॉइंटमेंट विनंती पाठवा',
      disclaimerPrefix:
        'ऑनलाइन पेमेंट किंवा बॅकएंड स्टोरेज वापरले जात नाही. आपत्कालीन परिस्थितीत कॉल करा:',
      disclaimerSuffix: '.',
      insuranceEnquiryOption: 'कॅशलेस विमा / टीपीए चौकशी',
    },
  },
};
