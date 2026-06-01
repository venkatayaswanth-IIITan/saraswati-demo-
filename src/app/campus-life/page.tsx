import type { Metadata } from "next";
import { Wind, FlaskConical, Home, UtensilsCrossed, Bus, Trophy } from "lucide-react";

export const metadata: Metadata = {
  title: "Campus Life",
  description:
    "Explore the state-of-the-art facilities at Sri Saraswathi's Prestige IIT & NEET Academy — AC classrooms, modern labs, hostel, dining, sports, and more.",
};

const facilityDetails = [
  {
    icon: Wind,
    title: "Air Conditioned Classrooms",
    color: "from-blue-500 to-blue-700",
    features: ["Smart interactive boards", "Ergonomic seating", "Optimal lighting", "Noise-free environment", "Centrally controlled AC"],
    description: "Our premium A/C classrooms create the perfect distraction-free environment for focused learning. Each room is equipped with the latest technology to enhance the teaching-learning experience.",
  },
  {
    icon: Home,
    title: "Hostel Accommodation",
    color: "from-emerald-500 to-emerald-700",
    features: ["Separate boys & girls hostels", "24/7 warden supervision", "24-hour security", "Wi-Fi connectivity", "Common study rooms"],
    description: "Our hostel campus on Mangamuru Road provides a safe, comfortable, and disciplined residential environment. Students get the focused study atmosphere they need to excel.",
  },
  {
    icon: FlaskConical,
    title: "Modern Laboratories",
    color: "from-purple-500 to-purple-700",
    features: ["Physics lab", "Chemistry lab", "Biology lab", "Latest instruments", "Safety protocols"],
    description: "State-of-the-art laboratories equipped with modern instruments and safety equipment ensure that students get hands-on practical experience to complement their theoretical studies.",
  },
  {
    icon: UtensilsCrossed,
    title: "Hygienic Dining Hall",
    color: "from-orange-500 to-orange-700",
    features: ["Nutritious balanced meals", "Hygienic preparation", "Qualified nutritionist oversight", "Multiple cuisine options", "Purified water"],
    description: "A healthy body supports a sharp mind. Our dining facility provides nutritious, hygienic meals prepared by trained cooks under the guidance of a nutritionist.",
  },
  {
    icon: Bus,
    title: "Transport Facility",
    color: "from-cyan-500 to-cyan-700",
    features: ["GPS-tracked fleet", "All major routes covered", "Experienced drivers", "Regular maintenance", "Morning & evening service"],
    description: "Our fleet of GPS-tracked buses covers all major areas of Ongole and surrounding towns, ensuring safe and timely transport for day scholars.",
  },
  {
    icon: Trophy,
    title: "Sports & Recreation",
    color: "from-rose-500 to-rose-700",
    features: ["Cricket ground", "Volleyball court", "Badminton court", "Physical fitness sessions", "Annual sports day"],
    description: "Physical activity is essential for overall development. Our sports facilities encourage students to maintain their fitness while also developing teamwork and leadership.",
  },
];

const galleryItems = [
  { label: "Main Campus", gradient: "from-blue-600 to-blue-800", emoji: "🏫" },
  { label: "AC Classrooms", gradient: "from-purple-600 to-purple-800", emoji: "📚" },
  { label: "Science Lab", gradient: "from-emerald-600 to-emerald-800", emoji: "🔬" },
  { label: "Hostel Block", gradient: "from-orange-600 to-orange-800", emoji: "🏨" },
  { label: "Dining Hall", gradient: "from-pink-600 to-pink-800", emoji: "🍽️" },
  { label: "Sports Ground", gradient: "from-cyan-600 to-cyan-800", emoji: "🏏" },
  { label: "Study Hall", gradient: "from-indigo-600 to-indigo-800", emoji: "✏️" },
  { label: "Library", gradient: "from-amber-600 to-amber-800", emoji: "📖" },
  { label: "Prayer Hall", gradient: "from-teal-600 to-teal-800", emoji: "🙏" },
];

export default function CampusLifePage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0A0F1E] via-[#0B4F8C] to-[#063660] py-20 relative overflow-hidden">
        <div className="absolute inset-0 pattern-dots opacity-20" />
        <div className="container-custom relative z-10 text-center">
          <span className="inline-block bg-white/10 text-[#FFD700] text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full mb-5">
            Campus Life
          </span>
          <h1 className="section-title text-white mb-5">
            A Campus Built for <span className="text-gradient-gold">Excellence</span>
          </h1>
          <p className="text-white/70 max-w-2xl mx-auto text-lg">
            World-class infrastructure that inspires learning, fosters discipline, and nurtures the whole student.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="section-padding bg-white dark:bg-[#0A0F1E]">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title text-[#0A0F1E] dark:text-white mb-4">
              Campus <span className="text-gradient">Gallery</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {galleryItems.map((item, i) => (
              <div
                key={i}
                className={`group relative aspect-video rounded-2xl overflow-hidden bg-gradient-to-br ${item.gradient} cursor-pointer`}
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                  <span className="text-5xl">{item.emoji}</span>
                  <span className="text-white font-bold text-sm">{item.label}</span>
                </div>
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white font-semibold text-sm bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm">
                    View Photo
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facility Cards */}
      <section className="section-padding bg-[#f8fafc] dark:bg-[#0d1626]">
        <div className="container-custom">
          <div className="text-center mb-14">
            <h2 className="section-title text-[#0A0F1E] dark:text-white mb-4">
              World-Class <span className="text-gradient">Facilities</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {facilityDetails.map((facility) => {
              const Icon = facility.icon;
              return (
                <div
                  key={facility.title}
                  className="bg-white dark:bg-[#1e293b] rounded-3xl overflow-hidden border border-[#e2e8f0] dark:border-[#334155] card-hover"
                >
                  <div className={`bg-gradient-to-r ${facility.color} p-6 flex items-center gap-4`}>
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                      <Icon size={24} className="text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white font-[var(--font-outfit)]">{facility.title}</h3>
                  </div>
                  <div className="p-6">
                    <p className="text-[#64748b] dark:text-[#94a3b8] text-sm mb-5 leading-relaxed">
                      {facility.description}
                    </p>
                    <ul className="space-y-2">
                      {facility.features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-sm text-[#374151] dark:text-[#d1d5db]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#0B4F8C] shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Semi-Residential CTA */}
      <section className="section-padding bg-[#0B4F8C] relative overflow-hidden">
        <div className="absolute inset-0 pattern-dots opacity-20" />
        <div className="container-custom relative z-10 text-center">
          <h2 className="section-title text-white mb-5">
            Choose Your <span className="text-gradient-gold">Stay Option</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto mt-10">
            {[
              {
                title: "Full Residential",
                desc: "Live on campus with hostel accommodation, meals, and 24/7 support for total immersion in studies.",
                badge: "Most Popular",
              },
              {
                title: "Semi-Residential",
                desc: "Attend daily classes and study sessions, returning home in the evenings. Best of both worlds.",
                badge: "Flexible",
              },
            ].map((opt) => (
              <div key={opt.title} className="glass rounded-2xl p-7 border border-white/15 text-left">
                <span className="inline-block bg-[#FFD700]/20 text-[#FFD700] text-xs font-bold px-3 py-1 rounded-full mb-4">
                  {opt.badge}
                </span>
                <h3 className="text-xl font-bold text-white mb-3 font-[var(--font-outfit)]">{opt.title}</h3>
                <p className="text-white/70 text-sm leading-relaxed mb-5">{opt.desc}</p>
                <a href="/admissions" className="btn-secondary text-sm py-2.5 px-6">
                  Enquire Now →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
