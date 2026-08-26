/**
 * Doctor-specific content — edit this file to update the website.
 * Values marked "XX" are placeholders. Replace them here; components read from this file.
 */

export const PLACEHOLDER = "XX";
export const TO_BE_UPDATED = "To be updated";
export const DETAILS_PENDING = "Details to be updated";

export const verificationNotes = {
  qualifications:
    "Qualifications listed here are based on publicly available profiles and should be confirmed by the doctor before publication.",
  experience:
    "Hospital affiliations and designations must be verified before publication.",
  procedures:
    "Doctor verification required. This section lists draft procedures and does not claim that every procedure is performed by the doctor.",
  expertise:
    "These are draft website categories and must be verified by the doctor before publication.",
  academic: "Academic and research details must be verified before publication.",
  locations:
    "All current hospital affiliations, addresses, phone numbers and timings must be verified before publishing.",
  awards: "Do not publish until real awards, memberships and publications are confirmed.",
} as const;

export const doctor = {
  name: "Dr. Harish Chandra Gupta",
  honorificLastName: "Dr. Gupta",
  initials: "HCG",
  title: "Consultant Neurosurgeon",
  specialty: "Neurosurgery",
  city: "Kolkata",
  state: "West Bengal",
  country: "India",
  /** Replace "XX+" with the verified years of experience, e.g. "15+". */
  experienceYearsLabel: "XX+",
  photoAlt: "Professional photograph of Dr. Harish Chandra Gupta, to be added",
  photoCaption: "Professional photograph to be added",
} as const;

export const contact = {
  phone: PLACEHOLDER,
  email: PLACEHOLDER,
  whatsapp: PLACEHOLDER,
  clinicAddress: PLACEHOLDER,
  consultationHours: PLACEHOLDER,
  googleMaps: PLACEHOLDER,
} as const;

export const social = {
  facebook: PLACEHOLDER,
  instagram: PLACEHOLDER,
  linkedin: PLACEHOLDER,
} as const;

export const seo = {
  title: "Dr. Harish Chandra Gupta | Neurosurgeon in Kolkata",
  description:
    "Dr. Harish Chandra Gupta is a neurosurgeon in Kolkata offering specialist consultation and neurosurgical care. Explore his qualifications, areas of expertise and appointment information.",
  keywords: [
    "neurosurgeon Kolkata",
    "Dr Harish Chandra Gupta",
    "consultant neurosurgeon Salt Lake",
    "brain and spine surgery Kolkata",
  ],
  siteUrl: "https://www.example.com",
} as const;

export const hero = {
  headlineLine1: "Specialised Neurosurgical Care,",
  headlineLine2: "Focused on Every Patient.",
  subheadingName: doctor.name,
  subheadingTitle: doctor.title,
  subheadingLocation: doctor.city,
  primaryCta: "Book an Appointment",
  secondaryCta: "Contact",
  stats: [
    { label: "MBBS", value: "MBBS" },
    { label: "MS – General Surgery", value: "MS" },
    { label: "MCh – Neurosurgery", value: "MCh" },
    {
      label: `${doctor.experienceYearsLabel} Years Experience`,
      value: doctor.experienceYearsLabel,
      isExperience: true,
    },
  ],
} as const;

export const credentials = [
  { id: "mbbs", title: "MBBS", subtitle: "Medical degree" },
  { id: "ms", title: "MS – General Surgery", subtitle: "Postgraduate training" },
  { id: "mch", title: "MCh – Neurosurgery", subtitle: "Super-speciality" },
  { id: "specialist", title: "Neurosurgery Specialist", subtitle: "Consultant practice" },
] as const;

export const about = {
  title: "About Dr. Harish Chandra Gupta",
  biography: [
    "Dr. Harish Chandra Gupta is a neurosurgeon based in Kolkata, with specialist training in neurosurgery and experience in the evaluation and management of neurological and neurosurgical conditions.",
    "His clinical approach focuses on careful assessment, appropriate diagnosis and individualized treatment planning for patients requiring neurosurgical consultation.",
  ],
  philosophyTitle: "Professional Philosophy",
  philosophy:
    "Every patient presents with a unique clinical history. A thorough evaluation, clear communication and an individualized treatment plan are central to responsible neurosurgical care.",
} as const;

export const expertise = {
  title: "Areas of Expertise",
  intro:
    "Draft clinical categories for this demonstration website. Each area must be verified by the doctor before publication.",
  items: [
    {
      id: "brain-cranial",
      title: "Brain & Cranial Surgery",
      description: "Consultation and evaluation for selected cranial and intracranial conditions.",
    },
    {
      id: "spine",
      title: "Spine & Spinal Disorders",
      description: "Assessment of cervical, lumbar and degenerative spinal presentations.",
    },
    {
      id: "neurotrauma",
      title: "Neurotrauma",
      description: "Evaluation of head injury and related neurosurgical concerns, as clinically indicated.",
    },
    {
      id: "tumours",
      title: "Brain Tumours",
      description: "Specialist review of suspected or diagnosed intracranial tumours.",
    },
    {
      id: "cerebrovascular",
      title: "Cerebrovascular Conditions",
      description: "Discussion of selected vascular conditions affecting the brain and related vessels.",
    },
    {
      id: "skull-base",
      title: "Skull Base Conditions",
      description: "Assessment of disorders involving the skull base, subject to individual evaluation.",
    },
    {
      id: "peripheral-nerve",
      title: "Peripheral Nerve Disorders",
      description: "Evaluation of nerve compression and selected peripheral nerve conditions.",
    },
    {
      id: "degenerative-spine",
      title: "Degenerative Spine Conditions",
      description: "Review of age-related and degenerative spinal disorders and treatment options.",
    },
  ],
} as const;

export const conditions = {
  title: "Conditions",
  disclaimer: "Treatment suitability depends on individual clinical evaluation.",
  searchPlaceholder: "Search conditions",
  groups: [
    {
      id: "brain",
      name: "Brain & Cranial Conditions",
      items: [
        "Brain Tumours",
        "Hydrocephalus",
        "Head Injury",
        "Intracranial Bleeding",
        "Skull Base Disorders",
      ],
    },
    {
      id: "spine",
      name: "Spine Conditions",
      items: [
        "Cervical Spine Disorders",
        "Lumbar Spine Disorders",
        "Disc Problems",
        "Spinal Cord Compression",
        "Degenerative Spine Conditions",
      ],
    },
    {
      id: "nerve",
      name: "Nerve Conditions",
      items: ["Nerve Compression", "Peripheral Nerve Disorders", "Carpal Tunnel Syndrome"],
    },
    {
      id: "vascular",
      name: "Vascular / Other Neurosurgical Conditions",
      items: ["Cerebrovascular Disorders", "Carotid Artery Conditions", `Other ${PLACEHOLDER}`],
    },
  ],
} as const;

export const procedures = {
  title: "Procedures",
  intro:
    "The following list is a draft for this demonstration website. It does not state that every procedure is performed by the doctor.",
  verificationLabel: "Doctor verification required.",
  items: [
    {
      id: "tumour",
      title: "Brain Tumour Surgery",
      description:
        "Surgical treatment of selected intracranial tumours may be considered after imaging review and clinical assessment.",
    },
    {
      id: "craniotomy",
      title: "Craniotomy",
      description:
        "An opening in the skull used to access the brain for diagnosis or treatment, when clinically indicated.",
    },
    {
      id: "cranioplasty",
      title: "Cranioplasty",
      description:
        "Reconstruction of a skull defect, typically discussed after prior surgery or injury.",
    },
    {
      id: "burr-hole",
      title: "Burr Hole Surgery",
      description:
        "A focused cranial procedure that may be used in selected conditions after specialist evaluation.",
    },
    {
      id: "skull-base",
      title: "Skull Base Surgery",
      description:
        "Procedures involving the skull base, considered only after detailed assessment and discussion.",
    },
    {
      id: "cts",
      title: "Carpal Tunnel Decompression",
      description:
        "Release of pressure on the median nerve at the wrist, where examination and investigation support this option.",
    },
    {
      id: "carotid",
      title: "Carotid Artery Procedures",
      description:
        "Selected carotid procedures may be discussed as part of a broader vascular assessment.",
    },
    {
      id: "spinal",
      title: "Spinal Procedures",
      description:
        "Operative and non-operative options for spinal conditions are considered according to clinical findings.",
    },
    {
      id: "procedure-xx-1",
      title: PLACEHOLDER,
      description: TO_BE_UPDATED,
    },
    {
      id: "procedure-xx-2",
      title: PLACEHOLDER,
      description: TO_BE_UPDATED,
    },
  ],
} as const;

export const experience = {
  title: "Professional Experience",
  yearsLabel: doctor.experienceYearsLabel,
  intro: `Clinical experience: ${doctor.experienceYearsLabel} years — figure to be confirmed.`,
  roles: [
    {
      id: "manipal",
      organisation: "Manipal Hospital, Salt Lake, Kolkata",
      role: "Consultant – Neurosurgery",
      statusNote: "[VERIFY CURRENT DESIGNATION]",
      period: "Current / Recent",
    },
    {
      id: "desun",
      organisation: "Desun Hospital and Heart Institute, Kolkata",
      role: "Consultant – Neurosurgery",
      statusNote: "[VERIFY CURRENT STATUS]",
      period: "To be confirmed",
    },
    {
      id: "bangur",
      organisation: "Bangur Institute / IPGME&R",
      role: "Assistant Professor – Neurosurgery",
      statusNote: "[VERIFY CURRENT STATUS]",
      period: "To be confirmed",
    },
  ],
} as const;

export const education = {
  title: "Education & Qualifications",
  note: verificationNotes.qualifications,
  items: [
    {
      id: "mbbs",
      degree: "MBBS",
      institution: "King George's Medical College / KGMU",
      year: "2008",
    },
    {
      id: "ms",
      degree: "MS – General Surgery",
      institution: "Chhatrapati Shahu Ji Maharaj Medical University",
      year: "2011",
    },
    {
      id: "mch",
      degree: "MCh – Neurosurgery",
      institution: "West Bengal University of Health Sciences",
      year: "2015",
    },
  ],
  registration: {
    body: "West Bengal Medical Council",
    number: PLACEHOLDER,
  },
  additionalFellowships: PLACEHOLDER,
  additionalCertifications: PLACEHOLDER,
} as const;

export const awards = {
  title: "Awards & Recognition",
  items: [
    { id: "awards", label: "Awards & Recognitions", value: PLACEHOLDER },
    { id: "memberships", label: "Professional Memberships", value: PLACEHOLDER },
    { id: "fellowships", label: "Fellowships", value: PLACEHOLDER },
    { id: "publications", label: "Publications & Research", value: PLACEHOLDER },
  ],
  placeholderNote: DETAILS_PENDING,
} as const;

export const academic = {
  title: "Academic & Research Interests",
  note: "These topics are draft website content and must be verified before publication.",
  topics: [
    "Brain Tumour Surgery",
    "Minimally Invasive Neurosurgery",
    "Cranial Neurosurgery",
    "Spine Surgery",
    "Neurovascular Surgery",
  ],
  publications: PLACEHOLDER,
  presentations: PLACEHOLDER,
  affiliations: PLACEHOLDER,
} as const;

export const patientJourney = {
  title: "Patient Journey",
  disclaimer:
    "Treatment recommendations depend on individual clinical evaluation and diagnostic findings.",
  steps: [
    {
      number: "01",
      title: "Book a Consultation",
      text: "Request an appointment through the form or listed contact channels. A member of the team will confirm a suitable time.",
    },
    {
      number: "02",
      title: "Clinical Evaluation",
      text: "The consultation includes discussion of symptoms, medical history and examination, as appropriate.",
    },
    {
      number: "03",
      title: "Diagnosis & Discussion",
      text: "Available imaging and reports are reviewed, and findings are explained in clear language.",
    },
    {
      number: "04",
      title: "Individualised Treatment Plan",
      text: "Options are discussed in the context of your presentation. Suitability is determined after clinical evaluation.",
    },
  ],
} as const;

export const patientInfo = {
  title: "Patient Information",
  bringTitle: "What to Bring to Your Consultation",
  bringItems: [
    "Previous medical reports",
    "MRI / CT scans",
    "X-rays",
    "Previous prescriptions",
    "Current medication list",
    "Relevant laboratory reports",
    "Previous surgical records",
  ],
  expectTitle: "What to Expect",
  expectIntro: "The consultation may involve:",
  expectItems: [
    "Discussion of symptoms",
    "Medical history review",
    "Examination",
    "Review of imaging/reports",
    "Discussion of treatment options",
  ],
} as const;

export const testimonials = {
  title: "Patient Testimonials",
  intro: "Real patient comments will be published only with the doctor’s approval.",
  items: [
    "Patient testimonial to be added with doctor's approval.",
    "Patient testimonial to be added with doctor's approval.",
    "Patient testimonial to be added with doctor's approval.",
  ],
} as const;

export const faqs = [
  {
    q: "When should I consult a neurosurgeon?",
    a: "A neurosurgical opinion may be appropriate for selected brain, spine or nerve conditions, often after discussion with your physician. Timing depends on symptoms, imaging and clinical urgency.",
  },
  {
    q: "What should I bring to my appointment?",
    a: "Please bring previous medical reports, MRI or CT scans, X-rays, prescriptions, a current medication list, laboratory reports and any prior surgical records, where available.",
  },
  {
    q: "Do I need an MRI or CT scan before consultation?",
    a: `${PLACEHOLDER} – To be confirmed. Existing imaging, if already performed, is useful to bring to the visit.`,
  },
  {
    q: "How can I book an appointment?",
    a: `You may use the appointment request form on this website, or contact the clinic by phone (${PLACEHOLDER}) once confirmed. This demonstration form does not create a confirmed booking.`,
  },
  {
    q: "Where does Dr. Gupta consult?",
    a: `Manipal Hospital, Salt Lake, Kolkata is listed as a consulting location, subject to verification. Additional sites: ${PLACEHOLDER} – To be confirmed.`,
  },
  {
    q: "What are the consultation timings?",
    a: `${PLACEHOLDER} – To be confirmed.`,
  },
  {
    q: "Is online consultation available?",
    a: `${PLACEHOLDER} – To be confirmed.`,
  },
  {
    q: "What is the consultation fee?",
    a: `${PLACEHOLDER} – To be confirmed.`,
  },
  {
    q: "Can I get a second opinion?",
    a: "Patients may request a second opinion. Please bring prior records and imaging so the consultation can be as informed as possible. Scheduling details: XX – To be confirmed.",
  },
] as const;

export const appointment = {
  title: "Request an Appointment",
  intro:
    "This is a demonstration website. Submitting the form does not confirm a clinical appointment. A confirmation message is shown for presentation purposes only.",
  cta: "Request an Appointment",
  successTitle: "Thank you. Your appointment request has been received.",
  successBody: "Our team will contact you to confirm the appointment.",
} as const;

export const locations = [
  {
    id: "manipal",
    name: "Manipal Hospital, Salt Lake",
    city: "Kolkata",
    address: "IB-193, Sector III, Salt Lake City, Kolkata – 700091",
    phone: PLACEHOLDER,
    timings: PLACEHOLDER,
  },
  {
    id: "second",
    name: "XX Hospital / Clinic",
    city: PLACEHOLDER,
    address: PLACEHOLDER,
    phone: PLACEHOLDER,
    timings: PLACEHOLDER,
  },
] as const;

export const emergencyNotice =
  "For medical emergencies, please contact your nearest emergency department or emergency medical service immediately. This website is not an emergency medical service.";

export const legal = {
  privacy: "Privacy Policy",
  terms: "Terms",
  disclaimer: "Medical Disclaimer",
} as const;

export const demo = {
  banner: "Demonstration website prepared for the doctor — content pending verification.",
  footer: "Prepared as a professional website demonstration. Not for clinical use until verified.",
} as const;

export const nav = [
  { href: "/#home", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#expertise", label: "Expertise" },
  { href: "/#conditions", label: "Conditions" },
  { href: "/#procedures", label: "Procedures" },
  { href: "/#education", label: "Education" },
  { href: "/#experience", label: "Experience" },
  { href: "/#patient-information", label: "Patient Information" },
  { href: "/#faqs", label: "FAQs" },
  { href: "/#contact", label: "Contact" },
] as const;

export const footerLinks = [
  { href: "/#about", label: "About" },
  { href: "/#expertise", label: "Expertise" },
  { href: "/#conditions", label: "Conditions" },
  { href: "/#procedures", label: "Procedures" },
  { href: "/#patient-information", label: "Patient Information" },
  { href: "/#faqs", label: "FAQs" },
  { href: "/#contact", label: "Contact" },
] as const;

export function isPlaceholder(value: string) {
  return value === PLACEHOLDER || value.trim() === PLACEHOLDER;
}

export function displayValue(value: string, fallback = TO_BE_UPDATED) {
  if (isPlaceholder(value)) return fallback;
  return value;
}
