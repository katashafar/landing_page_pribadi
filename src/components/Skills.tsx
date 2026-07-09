import { Code, Database, Server, Terminal, Wrench } from 'lucide-react';

const skillCategories = [
  {
    title: "Backend Development",
    icon: <Server size={24} />,
    skills: ["Node.js", "Golang (Gin)", "Python", "Microservices", "REST APIs", "Swagger API"]
  },
  {
    title: "Database & Caching",
    icon: <Database size={24} />,
    skills: ["PostgreSQL", "MongoDB", "Redis", "Microsoft SQL Server", "SQL"]
  },
  {
    title: "DevOps & Infrastructure",
    icon: <Terminal size={24} />,
    skills: ["Docker", "Docker Swarm", "Apache Kafka", "Windows Server", "Application Deployment", "System Monitoring"]
  },
  {
    title: "Frontend & Web",
    icon: <Code size={24} />,
    skills: ["React.js", "TypeScript", "Tailwind CSS", "HTML", "CSS", "Vite"]
  },
  {
    title: "Tools & Others",
    icon: <Wrench size={24} />,
    skills: ["Postman API", "SCADA", "Computer Hardware Troubleshooting", "IT Integration"]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Technical Skills</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            A comprehensive set of tools and technologies I use to build robust, scalable applications and maintain high-availability infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div key={index} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
              <div className="w-14 h-14 bg-bca/5 text-bca rounded-2xl flex items-center justify-center mb-6 group-hover:bg-bca group-hover:text-white transition-colors">
                {category.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-6">{category.title}</h3>
              <div className="flex flex-wrap gap-2.5">
                {category.skills.map((skill, i) => (
                  <span key={i} className="px-3.5 py-1.5 bg-slate-50 border border-slate-100 text-slate-700 text-sm font-medium rounded-xl hover:border-bca/30 hover:bg-bca/5 transition-colors">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
