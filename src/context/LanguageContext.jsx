import { createContext, useContext, useState } from 'react';

const LanguageContext = createContext(null);

const TRANSLATIONS = {
  en: {
    home: 'Home',
    aboutUs: 'About Us',
    bookAppointment: 'Book Appointment',
    exploreDepartments: 'Explore Departments',
    bookVisit: 'Book Visit',
    emergencyTitle: '24×7 Emergency Medical Services',
    emergencySubtitle: 'Immediate accident, trauma, and critical care support in Rahuri.',
    emergencyHelpline: 'Emergency Helpline',
    callNow: 'Call Now',
    facilitiesTitle: 'Healthcare Facilities Under One Roof',
    facilitiesSubtitle: 'In-house diagnostics, critical care, trauma response, and renal dialysis.',
    departmentsTitle: 'Our Medical Departments',
    departmentsSubtitle:
      'Dedicated specialist care across ten core medical and surgical departments.',
    schemesTitlePrefix: 'Treatment Available Under',
    schemesTitleAccent: 'Government Health Schemes',
    schemesSubtitle:
      'Eligible patients can receive free medical treatment and medicines at our hospital under applicable government healthcare schemes.',
    completeCareTitle: 'Complete Care, All in One Place',
    completeCareSubtitle:
      'From essential medical facilities to emergency support, Lifein is committed to accessible healthcare in Rahuri.',
    scheduleTitle: 'Schedule Your Consultation',
    scheduleSubtitle: 'Call our appointment desk or request a visit online.',
    appointmentDesk: 'Appointment Desk',
    contactTitle: "We're Here to Help.",
    contactSubtitle: 'Visit us or get in touch with our hospital team.',
    findUs: 'FIND US',
    contact: 'CONTACT',
    hospitalEnquiries: 'Hospital Enquiries',
    getDirections: 'Get Directions',
    heroEyebrow: 'MULTISPECIALITY HOSPITAL',
    heroTagline:
      'Free and Quality Healthcare, Modern medical facilities and round-the-clock emergency support, all under one roof in Rahuri.',
    aboutTitle: 'About Us',
    aboutSubheading: 'A New Chapter of Healthcare in Rahuri Begins Here!',
    directorsTitle: 'A Message from Our Directors',
    infraTitle: 'Medical Infrastructure',
    infraSubtitle: 'Equipped with five core diagnostic, emergency, and critical care units.',
    reviewsPrefix: 'Patient',
    reviewsAccent: 'Reviews',
    reviewsSubtitle: 'Real experiences shared by patients and families cared for at Lifein Hospital.',
    quickLinks: 'Quick Links',
    contactAndAppointments: 'Contact & Appointments',
    emergencyAndGeneral: 'Emergency & General:',
  },
  mr: {
    home: 'मुख्यपृष्ठ',
    aboutUs: 'आमच्याबद्दल',
    bookAppointment: 'अपॉइंटमेंट घ्या',
    exploreDepartments: 'विभाग पहा',
    bookVisit: 'भेट निश्चित करा',
    emergencyTitle: '२४×७ आपत्कालीन वैद्यकीय सेवा',
    emergencySubtitle: 'राहुरीमध्ये तात्काळ अपघात, ट्रॉमा आणि अतिदक्षता सेवा.',
    emergencyHelpline: 'आपत्कालीन हेल्पलाइन',
    callNow: 'कॉल करा',
    facilitiesTitle: 'एकाच छताखाली वैद्यकीय सुविधा',
    facilitiesSubtitle: 'इन-हाऊस तपासण्या, अतिदक्षता, ट्रॉमा आणि डायलिसिस सुविधा.',
    departmentsTitle: 'आमचे वैद्यकीय विभाग',
    departmentsSubtitle: 'दहा प्रमुख वैद्यकीय व शस्त्रक्रिया विभागांमध्ये तज्ज्ञ उपचार.',
    schemesTitlePrefix: 'शासकीय आरोग्य योजनांअंतर्गत',
    schemesTitleAccent: 'मोफत उपचार उपलब्ध',
    schemesSubtitle:
      'पात्र रुग्णांना लागू शासकीय आरोग्य योजनांअंतर्गत आमच्या रुग्णालयात मोफत उपचार आणि औषधे मिळतात.',
    completeCareTitle: 'संपूर्ण आरोग्य सेवा, एकाच ठिकाणी',
    completeCareSubtitle:
      'आवश्यक वैद्यकीय सुविधांपासून आपत्कालीन सेवेपर्यंत, लाईफइन राहुरीत सुलभ आरोग्य सेवेसाठी कटिबद्ध आहे.',
    scheduleTitle: 'आपली सल्लामसलत निश्चित करा',
    scheduleSubtitle: 'आमच्या अपॉइंटमेंट डेस्कला कॉल करा किंवा ऑनलाइन भेट बुक करा.',
    appointmentDesk: 'अपॉइंटमेंट डेस्क',
    contactTitle: 'आम्ही मदतीसाठी सदैव तत्पर आहोत.',
    contactSubtitle: 'आम्हाला भेट द्या किंवा आमच्या रुग्णालय टीमशी संपर्क साधा.',
    findUs: 'पत्ता',
    contact: 'संपर्क',
    hospitalEnquiries: 'रुग्णालय चौकशी',
    getDirections: 'दिशानिर्देश पहा',
    heroEyebrow: 'मल्टीस्पेशालिटी हॉस्पिटल',
    heroTagline:
      'Free and Quality Healthcare, Modern medical facilities and round-the-clock emergency support, all under one roof in Rahuri.',
    aboutTitle: 'आमच्याबद्दल',
    aboutSubheading: 'राहुरीमध्ये आरोग्य सेवेचा एक नवा अध्याय सुरू!',
    directorsTitle: 'आमच्या संचालकांचा संदेश',
    infraTitle: 'वैद्यकीय पायाभूत सुविधा',
    infraSubtitle: 'पाच प्रमुख निदान, आपत्कालीन आणि अतिदक्षता विभागांनी सुसज्ज.',
    reviewsPrefix: 'रुग्णांचे',
    reviewsAccent: 'अभिप्राय',
    reviewsSubtitle: 'लाईफइन हॉस्पिटलमधील रुग्ण आणि त्यांच्या कुटुंबियांचे खरे अनुभव.',
    quickLinks: 'महत्त्वाच्या लिंक्स',
    contactAndAppointments: 'संपर्क आणि अपॉइंटमेंट',
    emergencyAndGeneral: 'आपत्कालीन व सामान्य:',
  },
};

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en');

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'en' ? 'mr' : 'en'));
  };

  const t = TRANSLATIONS[lang];

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
