export interface ClinicInfo {
  name: string;
  tagline: string;
  demoNotice: string;
  phone: string;
  email: string;
  addressLine1: string;
  addressLine2: string;
  hours: { day: string; time: string }[];
  whatsappNumber: string;
  whatsappDefaultMessage: string;
}

export const CLINIC_INFO: ClinicInfo = {
  name: 'Neo Dental',
  tagline: 'Dental Care',
  demoNotice:
    'Demo Showcase: Clinic details, clinician profiles, smile cases, testimonials, and appointment submissions on this site are fictional placeholders created for demonstration.',
  phone: '+1 (555) 019-4820',
  email: 'care@neodental-demo.example',
  addressLine1: '420 Mercer Square, Suite 300',
  addressLine2: 'Austin, TX 78701 (Demo Location)',
  hours: [
    { day: 'Monday – Friday', time: '08:00 – 18:30' },
    { day: 'Saturday', time: '09:00 – 14:30' },
    { day: 'Sunday', time: 'Emergency On-Call Only' },
  ],
  whatsappNumber: '15550194820',
  whatsappDefaultMessage:
    'Hello Neo Dental Demo Clinic, I would like to ask about scheduling a dental consultation.',
};

export function getWhatsAppUrl(customMessage?: string): string {
  const msg = encodeURIComponent(customMessage ?? CLINIC_INFO.whatsappDefaultMessage);
  return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${msg}`;
}

export interface TrustMetric {
  value: string;
  label: string;
  context: string;
}

export const TRUST_METRICS: TrustMetric[] = [
  {
    value: '12,400+',
    label: 'Patients Cared For',
    context: 'Across preventive & restorative care since 2016',
  },
  {
    value: '98.6%',
    label: '5-Year Implant Stability',
    context: 'Guided 3D titanium & ceramic integration protocol',
  },
  {
    value: '4.9 / 5',
    label: 'Patient Comfort Index',
    context: 'Measured across 2,100+ post-visit surveys',
  },
  {
    value: '15 Min',
    label: 'Average Lobby Wait',
    context: 'Scheduled precision blocks without overbooking',
  },
];

export type VisualDiagramVariant =
  | 'orthodontics'
  | 'endodontics'
  | 'crowns'
  | 'pediatric'
  | 'preventive'
  | 'blog-habits'
  | 'blog-checkup';

export interface Treatment {
  slug: string;
  index: string;
  title: string;
  category: 'Cosmetic' | 'Restorative' | 'Orthodontics' | 'Preventive' | 'Family Care';
  shortDescription: string;
  fullOverview: string;
  duration: string;
  anesthesia: string;
  longevity: string;
  featured?: boolean;
  visualType: 'photo' | 'diagram';
  imageSrc?: string;
  imageAlt: string;
  galleryImages?: { src: string; alt: string; caption?: string }[];
  diagramVariant?: VisualDiagramVariant;
  procedureSteps: { step: string; title: string; detail: string }[];
  idealFor: string[];
  faqs: { question: string; answer: string }[];
}

export const TREATMENTS: Treatment[] = [
  {
    slug: 'teeth-whitening',
    index: '01',
    title: 'Teeth Whitening',
    category: 'Cosmetic',
    shortDescription:
      'Enamel-safe clinical brightening calibrated to lift deep intrinsic staining by up to six natural shades in a single visit.',
    fullOverview:
      'Our in-studio whitening protocol pairs buffered desensitizing mineral gel with cold-spectrum LED photoactivation. Every session begins with digital shade mapping and gingival barrier protection so your enamel stays hydrated and comfortable throughout.',
    duration: '60 minutes',
    anesthesia: 'None required (desensitizing glaze included)',
    longevity: '18 – 24 months with maintenance',
    featured: true,
    visualType: 'photo',
    imageSrc: '/src/assets/images/treatment_cosmetic_smile_1797253651748.jpg',
    imageAlt: 'Radiant natural smile after Neo Dental clinical teeth whitening',
    procedureSteps: [
      {
        step: '01',
        title: 'Digital Shade Calibration',
        detail: 'Spectrophotometric baseline scan records your exact starting enamel tone.',
      },
      {
        step: '02',
        title: 'Gingival Isolation',
        detail: 'A light-cured protective barrier shields gums and soft tissue completely.',
      },
      {
        step: '03',
        title: 'Activated Brightening Cycles',
        detail: 'Three 15-minute passes of pH-balanced gel gently oxidize chromogenic stains.',
      },
      {
        step: '04',
        title: 'Nano-Hydroxyapatite Seal',
        detail: 'Remineralizing serum restores surface luster and prevents post-care sensitivity.',
      },
    ],
    idealFor: [
      'Coffee, tea, or red wine extrinsic discoloration',
      'Pre-wedding or milestone smile preparation',
      'Patients seeking natural brightness without chalky opacity',
    ],
    faqs: [
      {
        question: 'Will my teeth feel sensitive afterward?',
        answer:
          'We apply a potassium-nitrate and nano-hydroxyapatite mineral buffer before and after treatment, minimizing transient sensitivity for over 90% of patients.',
      },
      {
        question: 'Can whitening lighten existing crowns or veneers?',
        answer:
          'Whitening agents act only on natural tooth structure. During your consultation, we match future restorations or refresh surrounding teeth harmoniously.',
      },
    ],
  },
  {
    slug: 'dental-implants',
    index: '02',
    title: 'Dental Implants',
    category: 'Restorative',
    shortDescription:
      '3D-guided titanium and zirconia root replacements engineered for lifelong bite strength and natural gum harmony.',
    fullOverview:
      'Missing teeth affect chewing efficiency, bone volume, and facial balance. Using CBCT 3D cone-beam imaging and custom surgical guides, Neo Dental places biocompatible implants with sub-millimeter precision and custom porcelain crowns that mirror natural translucency.',
    duration: '60 – 90 min placement',
    anesthesia: 'Local comfort numbing + optional mild sedation',
    longevity: '20+ years / lifelong structural root',
    featured: true,
    visualType: 'photo',
    imageSrc: '/src/assets/images/treatment_precision_suite_1797253650451.jpg',
    imageAlt: 'Digital 3D dental implant suite with intraoral scanning equipment',
    procedureSteps: [
      {
        step: '01',
        title: 'CBCT 3D Bone Mapping',
        detail: 'Low-dose 3D imaging evaluates bone density, sinus anatomy, and nerve pathways.',
      },
      {
        step: '02',
        title: 'Digital Guide Fabrication',
        detail: 'A custom sleeve template ensures exact angulation without exploratory incisions.',
      },
      {
        step: '03',
        title: 'Biocompatible Placement',
        detail: 'Gentle keyhole placement introduces a medical-grade titanium or zirconia post.',
      },
      {
        step: '04',
        title: 'Custom Ceramic Restoration',
        detail: 'Once integrated, an optical scan crafts a bespoke porcelain crown.',
      },
    ],
    idealFor: [
      'Single missing teeth without altering adjacent healthy teeth',
      'Multi-tooth bridges anchored securely to bone',
      'Replacing unstable removable dentures',
    ],
    faqs: [
      {
        question: 'How long does implant healing take?',
        answer:
          'Osseointegration typically completes in 8 to 14 weeks. Temporary aesthetic restorations keep your smile complete throughout healing.',
      },
      {
        question: 'Is implant placement painful?',
        answer:
          'With 3D surgical guides and targeted local anesthesia, most patients compare recovery to a routine single extraction, managed with mild over-the-counter relief.',
      },
    ],
  },
  {
    slug: 'orthodontics-braces',
    index: '03',
    title: 'Orthodontics & Braces',
    category: 'Orthodontics',
    shortDescription:
      'Clear aligner systems and low-profile ceramic braces designed around balanced jaw alignment and facial aesthetics.',
    fullOverview:
      'Orthodontics at Neo Dental goes beyond straight front teeth. We simulate full-arch root movement digitally before treatment starts, offering clear removable aligners as well as self-ligating ceramic brackets for complex bite corrections.',
    duration: '6 – 18 months program',
    anesthesia: 'Non-invasive digital scanning',
    longevity: 'Permanent with nighttime retainer wear',
    featured: true,
    visualType: 'photo',
    imageSrc: '/src/assets/images/treatment_orthodontics_aligners_1797254775075.jpg',
    imageAlt: 'Clear custom orthodontic aligners resting on stone surface',
    diagramVariant: 'orthodontics',
    procedureSteps: [
      {
        step: '01',
        title: 'Optical 3D Impressions',
        detail: 'No putty trays—our intraoral camera captures 6,000 frames per second.',
      },
      {
        step: '02',
        title: 'Bite Simulation Preview',
        detail: 'Review projected tooth movement week-by-week before approving fabrication.',
      },
      {
        step: '03',
        title: 'Active Alignment Phase',
        detail: 'Bi-weekly aligner trays or gentle ceramic brackets guide predictable movement.',
      },
      {
        step: '04',
        title: 'Precision Retention',
        detail: 'Custom-milled clear retainers preserve your final arch alignment long-term.',
      },
    ],
    idealFor: [
      'Crowding, spacing, and midline asymmetry',
      'Overbite, underbite, and crossbite correction',
      'Adults seeking discreet daytime aligner wear',
    ],
    faqs: [
      {
        question: 'How often do I need check-in visits?',
        answer:
          'Clear aligner patients typically visit every 6 to 8 weeks, while ceramic brace adjustments occur every 5 to 6 weeks.',
      },
      {
        question: 'Am I too old for orthodontic treatment?',
        answer:
          'Healthy bone and gums respond to gentle orthodontic forces at any age—over half of our orthodontic patients are working adults.',
      },
    ],
  },
  {
    slug: 'cosmetic-dentistry',
    index: '04',
    title: 'Cosmetic Dentistry',
    category: 'Cosmetic',
    shortDescription:
      'Ultra-thin hand-layered porcelain veneers, composite bonding, and digital smile design tailored to your facial proportions.',
    fullOverview:
      'True cosmetic dentistry should never look artificial. Our prosthodontic studio designs custom smile architecture using facial-driven photography, minimally invasive enamel preparation, and master ceramist layering that preserves natural surface texture.',
    duration: '2 – 3 studio visits',
    anesthesia: 'Minimal local numbing when needed',
    longevity: '12 – 20 years for porcelain veneers',
    featured: true,
    visualType: 'photo',
    imageSrc: '/src/assets/images/hero_dental_clinic_1797253650281.jpg',
    imageAlt: 'Dentist reviewing custom cosmetic smile design on tablet with patient',
    procedureSteps: [
      {
        step: '01',
        title: 'Facial Harmony Photography',
        detail: 'Studio portraits analyze lip dynamics, smile arc, and tooth proportions.',
      },
      {
        step: '02',
        title: 'Trial Smile Mockup',
        detail: 'Test-drive a temporary resin preview directly on your teeth before any prep.',
      },
      {
        step: '03',
        title: 'Conservative Micro-Prep',
        detail: 'Preserve maximum natural enamel using magnification-assisted finishing.',
      },
      {
        step: '04',
        title: 'Artisanal Bonding',
        detail: 'Hand-glazed porcelain veneers are bonded under strict moisture isolation.',
      },
    ],
    idealFor: [
      'Chipped, worn, or unevenly proportioned incisors',
      'Closing persistent diastema gaps naturally',
      'Correcting deep developmental enamel discoloration',
    ],
    faqs: [
      {
        question: 'Do veneers always require shaving teeth down?',
        answer:
          'No. Modern feldspathic and lithium disilicate veneers are as thin as 0.3mm, allowing minimal-prep or no-prep workflows in many cases.',
      },
      {
        question: 'Can I preview how my smile will look first?',
        answer:
          'Yes. Every cosmetic case includes a physical Trial Smile mockup so you approve shape, length, and shade in person.',
      },
    ],
  },
  {
    slug: 'root-canal-treatment',
    index: '05',
    title: 'Root Canal Treatment',
    category: 'Restorative',
    shortDescription:
      'Microscope-assisted endodontic therapy that relieves acute toothache calmly and preserves your natural tooth structure.',
    fullOverview:
      'Modern root canal therapy feels similar to receiving a routine filling. Performed under high-magnification dental microscopy and digital apex telemetry, we gently remove inflamed nerve tissue, disinfect microscopic canals with ultrasonic irrigation, and seal the tooth cleanly.',
    duration: '60 – 75 minutes',
    anesthesia: 'Deep buffered local anesthesia',
    longevity: 'Lifelong preservation with crown support',
    visualType: 'diagram',
    diagramVariant: 'endodontics',
    imageAlt: 'Microscopic endodontic root canal precision schematic',
    procedureSteps: [
      {
        step: '01',
        title: 'Targeted Pain-Free Numbing',
        detail: 'Topical gel and buffered local anesthetic ensure complete tactile comfort.',
      },
      {
        step: '02',
        title: 'Microscopic Canal Access',
        detail: '20x optical magnification locates even hairline accessory root canals.',
      },
      {
        step: '03',
        title: 'Ultrasonic Disinfection',
        detail: 'Acoustic irrigant activation clears bacteria throughout complex root anatomy.',
      },
      {
        step: '04',
        title: 'Bioceramic 3D Seal',
        detail: 'Warm gutta-percha and bioceramic sealer lock out future reinfection.',
      },
    ],
    idealFor: [
      'Lingering hot or cold sensitivity and deep decay',
      'Cracked teeth reaching the inner pulp chamber',
      'Saving natural molars instead of extracting them',
    ],
    faqs: [
      {
        question: 'Does a root canal hurt?',
        answer:
          'No—the infection causes the pain, while the procedure immediately relieves pressure under thorough local anesthesia.',
      },
      {
        question: 'Will I need a crown afterward?',
        answer:
          'Back molars experiencing heavy chewing forces typically benefit from a protective ceramic onlay or crown to prevent future fracture.',
      },
    ],
  },
  {
    slug: 'teeth-cleaning',
    index: '06',
    title: 'Teeth Cleaning',
    category: 'Preventive',
    shortDescription:
      'Guided Biofilm Therapy using warm water micro-polishing to remove plaque and tartar comfortably without harsh scraping.',
    fullOverview:
      'Preventive hygiene is the foundation of long-term oral health. Instead of cold metal scalers and gritty pastes, our hygienists use Swiss Guided Biofilm Therapy—warm gentle erythritol air-polishing paired with piezo-ultrasonic tips that protect enamel and gum tissue.',
    duration: '45 minutes',
    anesthesia: 'None required (warm water comfort)',
    longevity: 'Recommended every 6 months',
    visualType: 'photo',
    imageSrc: '/src/assets/images/clinic_interior_lounge_1797253650367.jpg',
    imageAlt: 'Calm Scandinavian-inspired lounge at Neo Dental preventive clinic',
    procedureSteps: [
      {
        step: '01',
        title: 'Periodontal Screening',
        detail: 'Gentle gum health charting and digital cavity risk assessment.',
      },
      {
        step: '02',
        title: 'Biofilm Disclosure',
        detail: 'Harmless vegetable dye reveals hidden plaque zones for 100% thorough removal.',
      },
      {
        step: '03',
        title: 'Warm Air-Polishing',
        detail: 'Body-temperature water and fine powder lift surface stains painlessly.',
      },
      {
        step: '04',
        title: 'Targeted Ultrasonic Finish',
        detail: 'Minimal piezoelectric scaling clears mineralized calculus cleanly.',
      },
    ],
    idealFor: [
      'Routine six-month preventive checkups',
      'Patients with sensitive gums or dental implants',
      'Lifting tea, coffee, and surface pigmentation',
    ],
    faqs: [
      {
        question: 'How is Guided Biofilm Therapy different from traditional cleanings?',
        answer:
          'Warm water air-polishing eliminates cold sensitivity and avoids abrasive rubber-cup polishing that can wear delicate root surfaces.',
      },
      {
        question: 'Are dental X-rays taken at every cleaning?',
        answer:
          'Low-dose digital bitewing X-rays are recommended only at clinically appropriate intervals—usually every 12 to 24 months.',
      },
    ],
  },
  {
    slug: 'dental-crowns',
    index: '07',
    title: 'Dental Crown',
    category: 'Restorative',
    shortDescription:
      'Metal-free monolithic zirconia and ceramic crowns engineered for natural translucency, precision bite alignment, and lasting enamel protection.',
    fullOverview:
      'When a tooth has fractured or carries a large failing filling, a custom ceramic crown restores full structural integrity. Digital optical scanning replaces messy impressions, delivering precision margins that protect the gumline against recurrent decay.',
    duration: '2 appointments (or same-day CAD/CAM)',
    anesthesia: 'Local comfort anesthesia',
    longevity: '15+ years with routine hygiene',
    visualType: 'photo',
    imageSrc: '/assets/aistudio/Gemini_Generated_Image_8ojagq8ojagq8oja__1__3a68e2f8.jpeg',
    imageAlt: 'Custom ceramic dental crown restoration with occlusal anatomy and cobalt splash backdrop',
    galleryImages: [
      {
        src: '/assets/aistudio/Gemini_Generated_Image_8ojagq8ojagq8oja__1__3a68e2f8.jpeg',
        alt: 'Sculpted porcelain dental crown occlusal anatomy with blue and orange splash backdrop',
        caption: 'Biomimetic Occlusal Anatomy',
      },
      {
        src: '/assets/aistudio/Gemini_Generated_Image_8ojagq8ojagq8oja_0ac50e3c.jpeg',
        alt: 'Precision milled ceramic dental crown showing illuminated margin seal on clinical grid',
        caption: 'Micron-Sealed Margin Fit',
      },
    ],
    diagramVariant: 'crowns',
    procedureSteps: [
      {
        step: '01',
        title: 'Structural Reinforcement',
        detail: 'Damaged filling material is cleared and the core is rebuilt seamlessly.',
      },
      {
        step: '02',
        title: '3D Optical Scan',
        detail: 'Micron-level digital surface capture ensures an airtight margin fit.',
      },
      {
        step: '03',
        title: 'Ceramist Layering',
        detail: 'Custom shade characterization matches adjacent enamel translucency.',
      },
      {
        step: '04',
        title: 'Adhesive Cementation',
        detail: 'Bite contacts are equilibrated digitally for balanced chewing comfort.',
      },
    ],
    idealFor: [
      'Cracked cusps or heavily restored molars',
      'Replacing dark metal-margin legacy crowns',
      'Protecting teeth following root canal therapy',
    ],
    faqs: [
      {
        question: 'Will my crown show a dark line at the gum?',
        answer:
          'Never. We craft 100% metal-free porcelain and zirconia crowns so light transmits naturally right down to the gum margin.',
      },
      {
        question: 'How long do ceramic crowns last?',
        answer:
          'With regular checkups and nighttime protection if you clench, modern lithium disilicate and zirconia crowns routinely last 15 to 20 years or longer.',
      },
    ],
  },
  {
    slug: 'pediatric-dentistry',
    index: '08',
    title: 'Pediatric Dentistry',
    category: 'Family Care',
    shortDescription:
      'Gentle, confidence-building care for children and teens focused on positive habits, sealants, and healthy jaw development.',
    fullOverview:
      'Early dental experiences shape lifelong oral health habits. Our pediatric suites use calm tell-show-do introductions, whisper-quiet instruments, pain-free molar sealants, and growth monitoring so children feel curious and safe on every visit.',
    duration: '30 – 45 minutes',
    anesthesia: 'Non-invasive preventive focus',
    longevity: 'Lifelong healthy dental foundation',
    visualType: 'photo',
    imageSrc: '/src/assets/images/treatment_pediatric_smile_1797254777563.jpg',
    imageAlt: 'Happy child smiling with gentle pediatric dentist in bright suite',
    diagramVariant: 'pediatric',
    procedureSteps: [
      {
        step: '01',
        title: 'Tell-Show-Do Introduction',
        detail: 'Children explore gentle instruments at their own pace in a calm setting.',
      },
      {
        step: '02',
        title: 'Gentle Cleaning & Check',
        detail: 'Count teeth, polish enamel gently, and evaluate bite eruption patterns.',
      },
      {
        step: '03',
        title: 'Protective Fissure Sealants',
        detail: 'BPA-free flowable resin shields deep back-molar grooves from decay.',
      },
      {
        step: '04',
        title: 'Parent Coaching Plan',
        detail: 'Practical brushing, nutrition, and fluoride guidance tailored by age.',
      },
    ],
    idealFor: [
      'First dental visits starting around age 1',
      'Cavity-preventing molar sealants for school-age kids',
      'Early airway and orthodontic arch space monitoring',
    ],
    faqs: [
      {
        question: 'When should my child have their first checkup?',
        answer:
          'Pediatric guidelines recommend a first wellness visit within 6 months of the first tooth erupting, or by age one.',
      },
      {
        question: 'Why treat cavities in baby teeth if they fall out?',
        answer:
          'Primary teeth hold essential space for adult teeth, guide speech development, and prevent pain or infection affecting developing permanent buds.',
      },
    ],
  },
];

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialization: string;
  experience: string;
  education: string;
  languages: string;
  bio: string;
  imageSrc: string;
  initials: string;
  accentTone: 'cobalt' | 'orange';
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'elena-vance',
    name: 'Dr. Elena Vance, DDS',
    role: 'Clinical Director & Lead Prosthodontist',
    specialization: 'Cosmetic Dentistry, Veneers & Full-Mouth Rehabilitation',
    experience: '14 Years Clinical Experience (Demo Profile)',
    education: 'UCSF School of Dentistry · Prosthodontic Fellowship, Zurich',
    languages: 'English, French',
    bio: 'Dr. Vance founded Neo Dental around conservative, biomimetic restoration—preserving natural tooth structure while crafting resilient ceramic smiles tailored to each patient’s facial proportions.',
    imageSrc: '/src/assets/images/doctor_elena_portrait_1797253651424.jpg',
    initials: 'EV',
    accentTone: 'cobalt',
  },
  {
    id: 'alexander-reid',
    name: 'Dr. Alexander Reid, DMD',
    role: 'Senior Orthodontist & Implant Specialist',
    specialization: 'Clear Aligners, Digital Orthodontics & 3D Guided Implants',
    experience: '12 Years Clinical Experience (Demo Profile)',
    education: 'Harvard School of Dental Medicine · Orthodontics Residency',
    languages: 'English, German',
    bio: 'Combining digital 3D biomechanics with aesthetic orthodontics, Dr. Reid designs predictable clear aligner and implant rehabilitation plans that harmonize bite function and profile balance.',
    imageSrc: '/src/assets/images/doctor_marcus_portrait_1797253651471.jpg',
    initials: 'AR',
    accentTone: 'cobalt',
  },
  {
    id: 'priya-nair',
    name: 'Dr. Priya Nair, DDS, MS',
    role: 'Endodontist & Microsurgical Specialist',
    specialization: 'Microscope Root Canal Therapy & Pain-Free Emergency Care',
    experience: '9 Years Clinical Experience (Demo Profile)',
    education: 'University of Michigan · MS in Endodontics',
    languages: 'English, Hindi, Malayalam',
    bio: 'Known for her calm chairside manner, Dr. Nair specializes in high-magnification endodontic care that turns anxious emergency visits into comfortable, tooth-saving experiences.',
    imageSrc: '/src/assets/images/doctor_priya_portrait_1797254775574.jpg',
    initials: 'PN',
    accentTone: 'orange',
  },
  {
    id: 'julian-thorne',
    name: 'Dr. Julian Thorne, DMD',
    role: 'Pediatric & Preventive Care Lead',
    specialization: 'Pediatric Dentistry, Guided Biofilm Hygiene & Early Growth',
    experience: '11 Years Clinical Experience (Demo Profile)',
    education: 'Columbia University College of Dental Medicine',
    languages: 'English, Spanish',
    bio: 'Dr. Thorne partners with families to build fearless lifelong dental habits, using gentle tell-show-do communication and preventive sealants designed specifically for growing smiles.',
    imageSrc: '/src/assets/images/doctor_julian_portrait_1797254773809.jpg',
    initials: 'JT',
    accentTone: 'orange',
  },
];

export interface SmileTransformationCase {
  id: string;
  caseNumber: string;
  title: string;
  treatmentSlug: string;
  treatmentName: string;
  duration: string;
  shadeOrAlignmentGain: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
  beforeNote: string;
  afterNote: string;
}

export const SMILE_TRANSFORMATIONS: SmileTransformationCase[] = [
  {
    id: 'case-01',
    caseNumber: 'CASE 01',
    title: 'Natural Shade & Edge Balance',
    treatmentSlug: 'teeth-whitening',
    treatmentName: 'Teeth Whitening + Micro-Bonding',
    duration: '1 Studio Visit (75 Min)',
    shadeOrAlignmentGain: '+5 Shades Brighter · Zero Sensitivity',
    summary:
      'Lifted years of espresso staining with buffered photoactivated whitening and smoothed minor central incisor edge wear using conservative nano-composite.',
    imageSrc: '/src/assets/images/treatment_cosmetic_smile_1797253651748.jpg',
    imageAlt: 'Natural radiant female smile case study after clinical whitening',
    beforeNote: 'Shade B3 baseline with mild incisal chipping from nighttime clenching.',
    afterNote: 'Balanced B1 natural luster with preserved translucent enamel edges.',
  },
  {
    id: 'case-02',
    caseNumber: 'CASE 02',
    title: 'Discreet Adult Arch Alignment',
    treatmentSlug: 'orthodontics-braces',
    treatmentName: 'Clear Aligner Orthodontics',
    duration: '8 Months · 16 Aligner Stages',
    shadeOrAlignmentGain: '3.4mm Midline & Crowding Resolved',
    summary:
      'Corrected lower anterior crowding and rotated upper premolars using optical 3D aligner staging without visible brackets.',
    imageSrc: '/src/assets/images/gallery_smile_transformation_1797254774655.jpg',
    imageAlt: 'Confident smiling male patient after clear aligner orthodontic care',
    beforeNote: 'Moderate lower crowding with uneven upper canine torque.',
    afterNote: 'Harmonious broad smile arc with balanced bilateral bite contacts.',
  },
  {
    id: 'case-03',
    caseNumber: 'CASE 03',
    title: 'Digital Ceramic Precision',
    treatmentSlug: 'dental-implants',
    treatmentName: '3D Guided Implant & Ceramic Crown',
    duration: '12 Weeks Integrated Healing',
    shadeOrAlignmentGain: 'Sub-Millimeter Guided Fit',
    summary:
      'Replaced a fractured premolar using a keyhole 3D surgical sleeve and hand-layered zirconia crown matched seamlessly to neighboring enamel.',
    imageSrc: '/src/assets/images/treatment_orthodontics_aligners_1797254775075.jpg',
    imageAlt: 'Precision transparent aligners and restorative digital dental tray',
    beforeNote: 'Vertical root fracture requiring atraumatic extraction.',
    afterNote: 'Full chewing strength restored with natural gum papilla contour.',
  },
];

export interface Testimonial {
  id: string;
  patientName: string;
  treatment: string;
  quote: string;
  outcome: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    patientName: 'claire_h',
    treatment: 'Porcelain Veneers & Whitening',
    quote:
      'Before visiting Neo Dental, I hid my smile in photos because of uneven worn edges. Trying the physical Trial Smile mockup gave me total confidence—everyone notices how rested I look, yet nobody guesses I had dental work.',
    outcome: 'Completed in 3 visits · Zero sensitivity',
  },
  {
    id: 't2',
    patientName: 'david_k',
    treatment: '3D Guided Dental Implant',
    quote:
      'I put off replacing a fractured molar for two years out of fear of surgery. Dr. Reid mapped everything in 3D first, the placement took less than an hour, and chewing feels completely natural again.',
    outcome: 'Single-hour guided placement · Full bite restored',
  },
  {
    id: 't3',
    patientName: 'sophia_m',
    treatment: 'Clear Aligners & Guided Hygiene',
    quote:
      'Every detail at Neo Dental feels thoughtful rather than clinical. Warm-water cleanings completely cured my dental anxiety, and my 9-month aligner plan stayed right on schedule without guesswork.',
    outcome: '9-month aligner completion · Comfort-first care',
  },
];

export const TESTIMONIAL_DISPLAY_NAMES: Record<string, string> = {
  claire_h: 'Claire Henderson (Demo Patient)',
  david_k: 'David Kowalski (Demo Patient)',
  sophia_m: 'Sophia Morales (Demo Patient)',
};

export interface BlogPost {
  slug: string;
  title: string;
  category: 'Preventive Care' | 'Cosmetic Guide' | 'Restorative' | 'Pediatric Health';
  date: string;
  readTime: string;
  author: string;
  excerpt: string;
  visualType: 'photo' | 'diagram';
  imageSrc?: string;
  imageAlt: string;
  diagramVariant?: VisualDiagramVariant;
  keyTakeaways: string[];
  sections: { heading: string; paragraphs: string[] }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: '5-tips-for-healthy-teeth',
    title: '5 Tips for Healthy Teeth',
    category: 'Preventive Care',
    date: 'November 18, 2026',
    readTime: '4 min read',
    author: 'Dr. Julian Thorne, DMD',
    excerpt:
      'Five evidence-backed daily habits—from brushing timing after acidic meals to interdental cleaning—that protect enamel for decades.',
    visualType: 'diagram',
    diagramVariant: 'blog-habits',
    imageAlt: 'Five clinical daily habits illustration for long-term enamel protection',
    keyTakeaways: [
      'Wait 30 minutes after coffee or citrus before brushing so enamel can re-harden.',
      'Spit toothpaste foam without rinsing with water so fluoride stays active longer.',
      'Clean between teeth once nightly—brushes reach only 60% of tooth surfaces.',
    ],
    sections: [
      {
        heading: '1. Brush gently for two minutes with soft bristles',
        paragraphs: [
          'Scrubbing harder does not remove more plaque—it gradually wears away protective cervical enamel and causes gum recession. Angle soft bristles 45 degrees toward the gumline using light circular pressure.',
        ],
      },
      {
        heading: '2. Spit, don’t rinse immediately after brushing',
        paragraphs: [
          'Rinsing straight away washes off concentrated fluoride and remineralizing minerals before they can fortify enamel overnight. Simply spit out excess foam and let the remaining thin film work.',
        ],
      },
      {
        heading: '3. Prioritize nightly interdental care',
        paragraphs: [
          'Almost half of adult cavities begin on the tight contact surfaces between molars. Whether you prefer waxed floss, soft interdental brushes, or a water flosser, consistency every evening makes the biggest clinical difference.',
        ],
      },
      {
        heading: '4. Pause 30 minutes after acidic drinks',
        paragraphs: [
          'Sparkling water, espresso, and citrus momentarily soften surface enamel. Rinse with plain water right after finishing your drink and wait half an hour before brushing.',
        ],
      },
      {
        heading: '5. Address nighttime clenching early',
        paragraphs: [
          'Stress-related teeth grinding creates microscopic enamel fractures long before pain starts. A thin custom nightguard cushions jaw joints and prevents premature wear.',
        ],
      },
    ],
  },
  {
    slug: 'why-regular-dental-checkups-matter',
    title: 'Why Regular Dental Checkups Matter',
    category: 'Preventive Care',
    date: 'November 04, 2026',
    readTime: '5 min read',
    author: 'Dr. Elena Vance, DDS',
    excerpt:
      'Why biannual digital checkups catch silent decay, gum inflammation, and microscopic cracks long before discomfort ever appears.',
    visualType: 'diagram',
    diagramVariant: 'blog-checkup',
    imageAlt: 'Preventive dental checkup timeline and early detection diagram',
    keyTakeaways: [
      'Early enamel demineralization can often be reversed without any drilling.',
      'Routine screenings evaluate gum pockets, oral soft tissues, and bite wear.',
      'Preventive visits consistently cost a fraction of delayed emergency restorations.',
    ],
    sections: [
      {
        heading: 'Dental issues rarely hurt until they are advanced',
        paragraphs: [
          'Enamel contains no nerve endings. A cavity can quietly expand beneath the chewing surface for months before reaching sensitive dentin—meaning waiting for a toothache almost always turns a simple preventive step into a larger restoration.',
        ],
      },
      {
        heading: 'What happens during a modern Neo Dental exam',
        paragraphs: [
          'Beyond checking for cavities, your clinician measures gum attachment levels, screens oral tissues, checks existing fillings for hairline margin gaps, and compares optical 3D scans year-over-year to spot subtle enamel wear.',
        ],
      },
      {
        heading: 'Oral health mirrors systemic wellness',
        paragraphs: [
          'Chronic periodontal inflammation is closely linked with cardiovascular health and glycemic control. Keeping gums calm and biofilm-free supports far more than your smile alone.',
        ],
      },
    ],
  },
  {
    slug: 'understanding-teeth-whitening',
    title: 'Understanding Teeth Whitening',
    category: 'Cosmetic Guide',
    date: 'October 22, 2026',
    readTime: '5 min read',
    author: 'Dr. Elena Vance, DDS',
    excerpt:
      'How clinical whitening works beneath the enamel surface, why pH balance matters, and how to brighten safely without sensitivity.',
    visualType: 'photo',
    imageSrc: '/src/assets/images/treatment_cosmetic_smile_1797253651748.jpg',
    imageAlt: 'Natural bright enamel after clinical whitening consultation',
    keyTakeaways: [
      'True whitening breaks down chromogen molecules inside enamel rather than abrading the surface.',
      'Avoid gritty charcoal powders that scratch enamel and make teeth stain faster.',
      'Mineral buffers before and after treatment protect nerve comfort.',
    ],
    sections: [
      {
        heading: 'Surface polishing vs. intrinsic whitening',
        paragraphs: [
          'Whitening toothpastes rely on mild abrasives to scrub off coffee or tea film on the outside. Clinical whitening penetrates microscopic enamel prisms with oxygen radicals to break apart deeper color molecules safely.',
        ],
      },
      {
        heading: 'Why supervised concentration protects gums',
        paragraphs: [
          'Over-the-counter strips often slip onto delicate gum tissue or pool unevenly along crooked teeth. Custom isolation barriers and calibrated clinical gels brighten evenly right to the margins without tissue irritation.',
        ],
      },
      {
        heading: 'Keeping results luminous longer',
        paragraphs: [
          'For 48 hours following whitening, enamel pores remain slightly more receptive to pigments. Choosing clear or light-colored foods during that short window locks in brighter shades for up to two years.',
        ],
      },
    ],
  },
  {
    slug: 'when-do-you-need-dental-implants',
    title: 'When Do You Need Dental Implants?',
    category: 'Restorative',
    date: 'October 09, 2026',
    readTime: '6 min read',
    author: 'Dr. Alexander Reid, DMD',
    excerpt:
      'Recognizing the signs that a failing tooth or gap needs an implant—and how 3D-guided placement preserves jawbone structure.',
    visualType: 'photo',
    imageSrc: '/src/assets/images/treatment_precision_suite_1797253650451.jpg',
    imageAlt: 'Digital implant planning suite at Neo Dental',
    keyTakeaways: [
      'Unreplaced tooth gaps trigger gradual jawbone resorption and shifting neighbors.',
      'Implants preserve adjacent healthy teeth unlike traditional three-unit bridges.',
      'CBCT 3D planning confirms bone volume and nerve safety before treatment begins.',
    ],
    sections: [
      {
        heading: 'What happens when a missing tooth is left unfilled',
        paragraphs: [
          'Without root stimulation inside the jawbone, bone width diminishes most rapidly during the first 12 months after an extraction. Neighboring teeth gradually tilt into the open space, altering your bite and making hygiene harder.',
        ],
      },
      {
        heading: 'Common scenarios where implants are ideal',
        paragraphs: [
          'Patients often choose implants after an unrepairable vertical root fracture, congenital missing lateral incisors, or when tired of loose removable partial dentures that slip while speaking or dining.',
        ],
      },
      {
        heading: 'The advantage of 3D guided surgery',
        paragraphs: [
          'By combining digital surface scans with CBCT radiology, we design a precision surgical sleeve beforehand. That accuracy shortens chair time, minimizes swelling, and aligns the implant directly beneath your ideal crown position.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-take-care-of-your-childs-teeth',
    title: "How to Take Care of Your Child's Teeth",
    category: 'Pediatric Health',
    date: 'September 27, 2026',
    readTime: '5 min read',
    author: 'Dr. Julian Thorne, DMD',
    excerpt:
      'Age-by-age guidance for parents: first tooth brushing, snack timing, molar sealants, and building calm clinic confidence.',
    visualType: 'photo',
    imageSrc: '/src/assets/images/treatment_pediatric_smile_1797254777563.jpg',
    imageAlt: 'Smiling child visiting Neo Dental pediatric studio',
    diagramVariant: 'pediatric',
    keyTakeaways: [
      'Start gentle brushing with a rice-grain smear of fluoride paste at the first tooth.',
      'Frequency of sugary snacks matters more to cavities than total quantity.',
      'Protective sealants on first adult molars at age 6 dramatically cut decay risk.',
    ],
    sections: [
      {
        heading: 'Ages 0 to 3: Establishing fearless routines',
        paragraphs: [
          'Wipe baby gums with a soft damp cloth even before teeth appear, then transition to an infant soft brush. Booking a cheerful first wellness check around age one lets your child meet the dentist long before any treatment is ever needed.',
        ],
      },
      {
        heading: 'Ages 4 to 8: Smart snacks and molar sealants',
        paragraphs: [
          'Continuous sipping on juice or frequent crackers keeps oral pH acidic all afternoon. Pairing treats with meals and offering plain water afterward gives saliva time to neutralize acids. Around age six, seamless protective sealants shield newly erupted permanent molars.',
        ],
      },
      {
        heading: 'Ages 9 and up: Growth checkups and sports guards',
        paragraphs: [
          'Early orthodontic screening around age seven evaluates jaw space while growth is still adaptable. Active kids playing contact or court sports also benefit from a custom-fitted mouthguard that stays comfortable during breathing and speaking.',
        ],
      },
    ],
  },
];
