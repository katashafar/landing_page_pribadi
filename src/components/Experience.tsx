import { Briefcase, Calendar, MapPin } from 'lucide-react';

const experiences = [
  {
    title: "Back End Developer",
    company: "Tax Centre Universitas Indonesia (Tax Centre LPPIA FIA UI)",
    date: "Feb 2026 - Present",
    location: "On-site",
    description: [
      "Re-write ASP 4.5 to Node.js",
      "Create backend for reporting using Puppeteer",
      "Design backend for caching, messages queue using Redis, Kafka",
      "Create API using RESTful API and test using POSTMAN",
      "Using Swagger for documentation API",
      "Migrate database from SQL Server to PostgreSQL"
    ],
    skills: ["Node.js", "Golang", "PostgreSQL", "Redis", "MongoDB", "Kafka", "REST APIs", "Microservices"]
  },
  {
    title: "DevOps Engineer & IT Infrastructure Specialist",
    company: "Bhima Performa Indonesia",
    date: "Nov 2024 - Present",
    location: "West Java, Indonesia · On-site",
    description: [
      "System Deployment: Manage application and database deployment to local government (Pemda) servers.",
      "Infrastructure Design: Create software architecture and set up environments for new projects.",
      "System Health: Implement monitoring tools for servers and websites to ensure 24/7 uptime.",
      "Technical Support: Provide high-level Windows troubleshooting and hardware maintenance."
    ],
    skills: ["Docker", "Windows Server", "Databases", "Infrastructure", "Deployment", "Monitoring"]
  },
  {
    title: "Junior Technical Support & Data Recon",
    company: "PLN Icon Plus",
    date: "Nov 2023 - Nov 2024",
    location: "South Jakarta, Indonesia · On-site",
    description: [
      "Resolved technical issues through ticketing systems, including diagnosing database-related issues using SQL queries.",
      "Collaborated with multiple divisions to track and resolve complex technical incidents.",
      "Supported DevOps activities for SCADA project initiatives."
    ],
    skills: ["TypeScript", "Python", "SQL", "PostgreSQL", "SCADA", "React.js"]
  },
  {
    title: "Information Technology Technical Support",
    company: "Mitra Integrasi Informatika, PT",
    date: "Jul 2022 - Sep 2022",
    location: "On-site",
    description: [
      "Migrating domain from CCAI to CCEP.",
      "Technical Support Windows device (Laptop).",
      "Managed large-scale operating system and domain migration projects.",
      "Resolved post-migration software compatibility and configuration issues."
    ],
    skills: ["Windows", "Migration", "Technical Support"]
  },
  {
    title: "IT Support Intern",
    company: "Flip",
    date: "Nov 2021 - May 2022",
    location: "Pancoran Mas, West Java, Indonesia",
    description: [
      "Maintained Windows and MacBook devices for operational readiness.",
      "Managed IT assets including laptops, monitors, and smartphones.",
      "Follow Up Issue in Ticketing System and supported onboarding for new employees."
    ],
    skills: ["Troubleshooting", "macOS", "Windows", "IT Assets"]
  },
  {
    title: "Information Technology Business Consultant",
    company: "Genetika Solusi Bisnis",
    date: "Feb 2020 - Jun 2020",
    location: "Kelapa Gading, Jakarta",
    description: [
      "Create document for ISO Certification.",
      "Pre-assesment for Certification.",
      "Internal Audit."
    ],
    skills: ["Consulting", "ISO Certification", "Audit"]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <div className="flex items-center gap-4 mb-12">
          <div className="p-3 bg-bca/10 text-bca rounded-xl">
            <Briefcase size={28} />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Work Experience</h2>
        </div>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <div key={index} className="relative pl-8 md:pl-0">
              <div className="md:grid md:grid-cols-12 gap-8">
                {/* Timeline line */}
                <div className="hidden md:block md:col-span-3 text-right pt-1">
                  <div className="text-slate-500 font-medium text-sm flex items-center justify-end gap-2 mb-1">
                    <Calendar size={16} />
                    {exp.date}
                  </div>
                  <div className="text-slate-400 text-xs flex items-center justify-end gap-1">
                    <MapPin size={14} />
                    {exp.location}
                  </div>
                </div>

                {/* Timeline dot */}
                <div className="absolute left-0 md:left-auto md:right-0 md:-ml-[1.25rem] w-6 h-6 rounded-full bg-white border-4 border-bca z-10 mt-1 md:col-start-4 md:col-end-4 md:-translate-x-[4.2rem]"></div>
                
                {/* Timeline vertical line */}
                {index !== experiences.length - 1 && (
                  <div className="absolute left-[11px] md:left-[25.2%] top-6 bottom-[-3rem] w-px bg-slate-200"></div>
                )}

                {/* Content */}
                <div className="md:col-span-9 bg-slate-50 rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                  <h3 className="text-xl font-bold text-slate-900 mb-1">{exp.title}</h3>
                  <div className="text-bca font-medium mb-4 flex flex-col md:hidden">
                    <span>{exp.company}</span>
                    <span className="text-slate-500 text-sm mt-1 flex items-center gap-1"><Calendar size={14} /> {exp.date}</span>
                  </div>
                  <div className="text-bca font-medium mb-4 hidden md:block">{exp.company}</div>
                  
                  <ul className="space-y-2 mb-6">
                    {exp.description.map((desc, i) => (
                      <li key={i} className="text-slate-600 flex items-start gap-2">
                        <span className="text-bca mt-1.5 min-w-[6px] h-1.5 rounded-full bg-bca block"></span>
                        <span className="leading-relaxed">{desc}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill, i) => (
                      <span key={i} className="px-3 py-1 bg-white border border-slate-200 text-slate-600 text-xs font-medium rounded-lg shadow-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
