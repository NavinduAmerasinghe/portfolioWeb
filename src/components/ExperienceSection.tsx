import { Award, Briefcase, Calendar, HeartHandshake } from "lucide-react";

const experience = [
  {
    role: "Research Assistant",
    company: "Tampere University, Finland",
    period: "Jun 2026 – Present",
    current: true,
    highlights: [
      "Working on AIKO, an AI-driven traffic analytics project by Tampere University, TAMK and Fintraffic",
      "Developing and maintaining end-to-end MLOps pipelines covering data versioning, model tracking, automation and deployment",
      "Supporting research-driven AI development and experimentation",
    ],
  },
  {
    role: "Software Engineer",
    company: "ZILLIONe | Enterprise Technology Solutions, Sri Lanka",
    period: "Oct 2023 – Aug 2025",
    highlights: [
      "Designed and developed web applications for ERP and POS systems using React and TypeScript",
      "Built features for transaction processing, inventory management and financial operations",
      "Collaborated on system integrations with banking services",
      "Took part in UAT sessions with clients such as SLIC and Dialog",
    ],
  },
  {
    role: "Software Engineer",
    company: "Coduza | IT and Software Engineering Solutions, Sri Lanka",
    period: "Apr 2024 – Oct 2024",
    highlights: [
      "Developed and maintained SaaS-based CRM platform features using Node.js, Express and REST APIs",
      "Designed multi-tenant backend components to support multiple clients within a shared system",
      "Contributed to CI/CD pipelines and version-controlled deployments",
    ],
  },
  {
    role: "Intern Software Engineer",
    company: "Xinotech Software Solutions Pvt. Ltd., Sri Lanka",
    period: "Apr 2022 – Mar 2023",
    highlights: [
      "Contributed to an IoT-based system, working on backend services, system design and device integration",
      "Assisted in building features that handle real-time data and external device communication",
    ],
  },
];

const extras = [
  {
    title: "Volunteering",
    icon: HeartHandshake,
    items: [
      {
        name: "Student Ambassador & Content Crew",
        detail: "Tampere University: blogs and Instagram content",
        period: "Sep 2025 – Present",
      },
      {
        name: "Conference Assistant",
        detail: "ECER 2026, European Conference on Educational Research",
        period: "Aug 2026",
      },
    ],
  },
  {
    title: "Awards",
    icon: Award,
    items: [
      { name: "Best Presales (POS)", detail: "ZILLIONe", period: "2024" },
      { name: "The Billable Boss Award", period: "2024" },
      {
        name: "NBQSA & World Summit Awards nominations",
        detail: "Final year research project",
      },
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-20 lg:py-32 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Work <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Industry software engineering and academic research
          </p>
          <div className="w-20 h-1 bg-gradient-primary mx-auto mt-4 rounded-full" />
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {experience.map((job) => (
            <div
              key={`${job.company}-${job.period}`}
              className="bg-card rounded-xl p-6 md:p-8 border border-border shadow-card hover:shadow-glow transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="hidden sm:block p-3 rounded-lg bg-primary/10 shrink-0">
                  <Briefcase className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-1">
                    <h3 className="text-xl font-bold text-foreground">{job.role}</h3>
                    {job.current && (
                      <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="text-primary font-medium mb-2">{job.company}</p>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground mb-4">
                    <Calendar className="w-4 h-4" />
                    <span>{job.period}</span>
                  </div>
                  <ul className="space-y-2">
                    {job.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-3 text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                        <span className="text-foreground/80">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}

          <div className="grid md:grid-cols-2 gap-6">
            {extras.map((group) => (
              <div
                key={group.title}
                className="bg-card rounded-xl p-6 border border-border shadow-card"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <group.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg">{group.title}</h3>
                </div>
                <ul className="space-y-4">
                  {group.items.map((item) => (
                    <li key={item.name} className="text-sm">
                      <p className="font-medium text-foreground">{item.name}</p>
                      <p className="text-muted-foreground">
                        {[item.detail, item.period].filter(Boolean).join(" · ")}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
