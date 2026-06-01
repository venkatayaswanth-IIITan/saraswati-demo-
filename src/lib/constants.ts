// ============================================================
// Sri Saraswathi's Prestige IIT & NEET Academy — Constants
// ============================================================

export const ACADEMY_NAME = "Sri Saraswathi's Prestige IIT & NEET Academy";
export const ACADEMY_SHORT = "Sri Saraswathi's Prestige Academy";
export const ACADEMY_TAGLINE = "36 Years of Academic Excellence - Shaping Future Doctors & Engineers";
export const FOUNDING_YEAR = 1988;
export const CHAIRMAN_NAME = "Sri A.V. Ramana Reddy";
export const PHONE_PRIMARY = "9176162696";
export const PHONE_SECONDARY = "8143668888";
export const WHATSAPP_NUMBER = "919176162696";
export const INSTAGRAM_URL = "https://www.instagram.com/srisaraswathiacademy";

export const CAMPUSES = [
  {
    name: "Prestige Campus",
    address: "Anjaiah Road, Ongole",
    phone: PHONE_PRIMARY,
    mapUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3872.0!2d80.045!3d15.503!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTXCsDMwJzEwLjgiTiA4MMKwMDInNDIuMCJF!5e0!3m2!1sen!2sin!4v1",
  },
  {
    name: "Hostel Campus",
    address: "Mangamuru Road, Ongole",
    phone: PHONE_SECONDARY,
    mapUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3872.5!2d80.052!3d15.498!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTXCsDI5JzUyLjgiTiA4MMKwMDMnNDMuMiJF!5e0!3m2!1sen!2sin!4v1",
  },
];

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Campus Life", href: "/campus-life" },
  { label: "Results", href: "/results" },
  { label: "Admissions", href: "/admissions" },
  { label: "Contact", href: "/contact" },
];

export const STATS = [
  { value: 36, suffix: "+", label: "Years of Excellence", icon: "Award" },
  { value: 99, suffix: "+", label: "JEE Percentile", icon: "TrendingUp" },
  { value: 15000, suffix: "+", label: "Successful Students", icon: "Users" },
  { value: 200, suffix: "+", label: "Expert Faculty", icon: "GraduationCap" },
];

export const HIGHLIGHTS = [
  {
    title: "99+ Percentile in JEE Mains",
    description: "Consistently producing top rankers in JEE Mains and Advanced every year.",
    icon: "Star",
  },
  {
    title: "Dedicated NEET Coaching",
    description: "Specialized BiPC program with expert biology & chemistry faculty.",
    icon: "Microscope",
  },
  {
    title: "Experienced Faculty",
    description: "IIT & NIT alumni-led faculty with decades of teaching experience.",
    icon: "BookOpen",
  },
  {
    title: "Individual Attention",
    description: "Small batch sizes ensuring personalised mentoring for every student.",
    icon: "UserCheck",
  },
  {
    title: "Daily Study Monitoring",
    description: "Structured daily study hours with progress tracking and analytics.",
    icon: "Clock",
  },
  {
    title: "Rank-Oriented Training",
    description: "Rigorous test series modelled on actual IIT-JEE & NEET exam patterns.",
    icon: "Target",
  },
];

export const PROGRAMS = [
  {
    id: "mpc",
    name: "MPC Program",
    stream: "Engineering Track",
    color: "from-blue-600 to-blue-800",
    icon: "Calculator",
    description: "Comprehensive coaching for IIT-JEE and engineering entrance exams integrated with intermediate curriculum.",
    subjects: ["Mathematics", "Physics", "Chemistry"],
    exams: ["IIT JEE Advanced", "JEE Mains", "EAPCET", "Intermediate Integration"],
    features: ["Expert IIT alumni faculty", "Daily practice tests", "Weekly grand tests", "Personalised mentoring"],
  },
  {
    id: "bipc",
    name: "BiPC Program",
    stream: "Medical Track",
    color: "from-emerald-600 to-emerald-800",
    icon: "Stethoscope",
    description: "Targeted NEET coaching for aspiring doctors, integrated with intermediate board syllabus.",
    subjects: ["Biology", "Physics", "Chemistry"],
    exams: ["NEET UG", "EAPCET", "Intermediate Integration", "Medical Career Guidance"],
    features: ["NEET specialist faculty", "Biology lab sessions", "Medical mock tests", "Career counselling"],
  },
  {
    id: "foundation",
    name: "Foundation Program",
    stream: "Class 8–10",
    color: "from-purple-600 to-purple-800",
    icon: "Layers",
    description: "Early concept building program for students in classes 8-10, laying the foundation for competitive success.",
    subjects: ["Mathematics", "Science", "Aptitude"],
    exams: ["Competitive Exam Preparation", "School Boards", "Olympiads"],
    features: ["Concept-first approach", "Personal mentoring", "Aptitude training", "Parent progress reports"],
  },
];

export const FACILITIES = [
  {
    title: "A/C Classrooms",
    description: "Centrally air-conditioned smart classrooms with modern AV equipment for distraction-free learning.",
    icon: "Wind",
  },
  {
    title: "Modern Laboratories",
    description: "Well-equipped physics, chemistry, and biology labs for practical learning.",
    icon: "Flask",
  },
  {
    title: "Hostel Facilities",
    description: "Comfortable and secure hostel accommodation with 24/7 warden supervision.",
    icon: "Home",
  },
  {
    title: "Hygienic Dining",
    description: "Nutritious and hygienic meals prepared under strict quality standards.",
    icon: "UtensilsCrossed",
  },
  {
    title: "Transport Facility",
    description: "Fleet of buses covering all major routes in and around Ongole.",
    icon: "Bus",
  },
  {
    title: "Sports Ground",
    description: "Dedicated sports and recreation facilities for physical well-being.",
    icon: "Trophy",
  },
];

export const TESTIMONIALS = [
  {
    name: "Kiran Reddy",
    achievement: "JEE Advanced AIR 312",
    year: "2024",
    quote:
      "Sri Saraswathi's Academy transformed my approach to problem-solving. The faculty's dedication and personalised attention helped me crack JEE Advanced with an outstanding rank.",
    avatar: "/images/testimonials/student1.jpg",
  },
  {
    name: "Priya Lakshmi",
    achievement: "NEET Score 695/720",
    year: "2024",
    quote:
      "The biology faculty at this academy is simply exceptional. Their teaching methodology and the regular mock tests built my confidence to score 695 in NEET.",
    avatar: "/images/testimonials/student2.jpg",
  },
  {
    name: "Sai Charan",
    achievement: "JEE Mains 99.4 Percentile",
    year: "2023",
    quote:
      "36 years of excellence is not just a tagline — it's the reality. The structured study plan and weekly grand tests were instrumental in my success.",
    avatar: "/images/testimonials/student3.jpg",
  },
  {
    name: "Ananya Sharma",
    achievement: "NEET AIR 890",
    year: "2023",
    quote:
      "The semi-residential program was perfect for me. I got the discipline of a hostel environment while staying close to home. Grateful for the entire team.",
    avatar: "/images/testimonials/student4.jpg",
  },
];

export const INSTAGRAM_POSTS = [
  { id: 1, image: "/images/instagram/post1.jpg", likes: 342, caption: "🎉 JEE Results 2024 - Our students shine!" },
  { id: 2, image: "/images/instagram/post2.jpg", likes: 289, caption: "📚 Daily study sessions in progress" },
  { id: 3, image: "/images/instagram/post3.jpg", likes: 412, caption: "🏆 NEET toppers felicitation ceremony" },
  { id: 4, image: "/images/instagram/post4.jpg", likes: 198, caption: "🔬 Chemistry lab practical session" },
  { id: 5, image: "/images/instagram/post5.jpg", likes: 367, caption: "🎓 Orientation day for new batch 2024-25" },
  { id: 6, image: "/images/instagram/post6.jpg", likes: 521, caption: "🌟 36 Years of Excellence Celebration" },
  { id: 7, image: "/images/instagram/post7.jpg", likes: 234, caption: "📖 Library — the heart of our academy" },
  { id: 8, image: "/images/instagram/post8.jpg", likes: 445, caption: "🏅 Sports day champions!" },
  { id: 9, image: "/images/instagram/post9.jpg", likes: 311, caption: "🌿 Campus life at Sri Saraswathi's" },
];

export const RESULTS_HIGHLIGHTS = [
  { label: "JEE Advanced Qualifiers (2024)", value: 47 },
  { label: "NEET Qualifiers (2024)", value: 138 },
  { label: "99+ Percentile in JEE Mains", value: 23 },
  { label: "Students in Top 1000 (NEET)", value: 12 },
];

export const ADMISSION_STEPS = [
  {
    step: "01",
    title: "Inquiry",
    description: "Contact us via phone, WhatsApp, or fill the online form.",
    icon: "Phone",
  },
  {
    step: "02",
    title: "Counseling",
    description: "Meet our academic counselors for personalised guidance on program selection.",
    icon: "MessageCircle",
  },
  {
    step: "03",
    title: "Entrance Assessment",
    description: "Appear for our diagnostic test to identify your strengths and areas of improvement.",
    icon: "ClipboardList",
  },
  {
    step: "04",
    title: "Enrollment",
    description: "Complete the enrollment process with required documents and fee payment.",
    icon: "FileCheck",
  },
  {
    step: "05",
    title: "Orientation",
    description: "Join our welcome orientation and meet your faculty and batchmates.",
    icon: "Rocket",
  },
];

export const INTEGRATED_FEATURES = [
  "Daily Practice Tests",
  "Weekly Grand Tests",
  "Performance Analytics",
  "Doubt Clarification Sessions",
  "Personalized Mentoring",
  "Parent Progress Reports",
];

export const FAQ = [
  {
    question: "What programs does Sri Saraswathi's Academy offer?",
    answer:
      "We offer MPC (for IIT-JEE aspirants), BiPC (for NEET aspirants), and a Foundation program for classes 8-10. All programs are integrated with the intermediate board syllabus.",
  },
  {
    question: "Is hostel facility available?",
    answer:
      "Yes, we have a dedicated hostel campus on Mangamuru Road, Ongole with comfortable accommodation, hygienic food, and 24/7 warden supervision.",
  },
  {
    question: "What is the batch size?",
    answer:
      "We maintain small batch sizes to ensure individual attention. Each batch has a limited number of students to ensure every student receives personalised mentoring.",
  },
  {
    question: "When does the new academic session start?",
    answer:
      "New academic sessions typically begin in June each year. However, admissions are accepted on a rolling basis throughout the year based on seat availability.",
  },
  {
    question: "Do you provide transport facility?",
    answer:
      "Yes, we have a fleet of buses covering major routes in and around Ongole. Contact us for route details.",
  },
  {
    question: "Are there scholarships available?",
    answer:
      "Yes, merit-based scholarships are available for students who perform exceptionally well in our entrance assessment. Contact our admissions office for more details.",
  },
];
