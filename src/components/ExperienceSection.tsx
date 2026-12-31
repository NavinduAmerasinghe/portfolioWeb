import Section from "@/components/Section";
import { cn } from "@/lib/utils";

type Job = {
  role: string;
  company: string;
  period: string;
  /** Sets the colour on the timeline. */
  field: "academic" | "industry";
  current?: boolean;
  /** Held at the same time as the job listed before it. */
  alongside?: boolean;
  highlights: string[];
};

const experience: Job[] = [
  {
    role: "Research Assistant",
    company: "Tampere University, Finland",
    field: "academic",
    period: "Jun 2026 – Present",
    current: true,
    highlights: [
      "Working on AIKO, an AI-driven traffic analytics project by Tampere University, TAMK and Fintraffic",
      "Developing and maintaining end-to-end MLOps pipelines covering data versioning, model tracking, automation and deployment",
      "Supporting research-driven AI development and experimentation",
    ],
  },
  {
    role: "Teaching Assistant, Software Design (COMP.SE.110)",
    company: "Tampere University, Finland",
    field: "academic",
    period: "2026 – 2027",
    current: true,
    alongside: true,
    highlights: [
      "Mentor students in software design, problem-solving and engineering practices, working with the teaching team",
      "Review code, give constructive technical feedback, and evaluate the projects of four student groups",
    ],
  },
  {
    role: "Software Engineer",
    company: "ZILLIONe | Enterprise Technology Solutions, Sri Lanka",
    field: "industry",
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
    field: "industry",
    period: "Apr 2024 – Oct 2024",
    alongside: true,
    highlights: [
      "Developed and maintained SaaS-based CRM platform features using Node.js, Express and REST APIs",
      "Designed multi-tenant backend components to support multiple clients within a shared system",
      "Contributed to CI/CD pipelines and version-controlled deployments",
    ],
  },
  {
    role: "Intern Software Engineer",
    company: "Xinotech Software Solutions Pvt. Ltd., Sri Lanka",
    field: "industry",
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

const dot = {
  academic: { border: "border-primary", fill: "bg-primary", branch: "border-primary/45", text: "text-primary" },
  industry: { border: "border-violet", fill: "bg-violet", branch: "border-violet/45", text: "text-violet" },
};

/*
 * The timeline is drawn as a road. A job held alongside another one
 * leaves the main road and joins it again. Filled dots are current jobs.
 */
const ExperienceSection = () => (
  <Section id="experience" title="Work experience" intro="Industry software engineering and academic research">
    <ol className="relative">
      <li aria-hidden="true" className="absolute bottom-0 left-0 top-2 w-3 rounded-full bg-[hsl(220_16%_27%)] shadow-[inset_1px_0_0_hsl(0_0%_100%/0.15)]">
        <span className="absolute inset-y-2 left-1/2 -translate-x-1/2 border-l-2 border-dashed border-white/60" />
      </li>

      {experience.map((job) => (
        <li
          key={`${job.company}-${job.period}`}
          className={cn("relative pb-12 pl-10 last:pb-2 sm:pl-12", job.alongside && "pl-16 sm:pl-24")}
        >
          {job.alongside ? (
            <>
              <span
                aria-hidden="true"
                className={cn(
                  "absolute bottom-9 left-3 top-[0.6rem] w-[1.375rem] rounded-r-3xl border-[6px] border-l-0 sm:w-[2.625rem]",
                  dot[job.field].branch
                )}
              />
              <span
                aria-hidden="true"
                className={cn(
                  "absolute left-[1.45rem] top-9 h-5 w-5 rounded-full border-4 sm:left-[2.7rem]",
                  dot[job.field].border,
                job.current ? dot[job.field].fill : "bg-background"
                )}
              />
            </>
          ) : (
            <span
              aria-hidden="true"
              className={cn(
                "absolute -left-1.5 top-1 h-6 w-6 rounded-full border-4",
                dot[job.field].border,
                job.current ? dot[job.field].fill : "bg-background"
              )}
            />
          )}

          <div className="flex flex-col gap-x-6 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="text-xl font-bold leading-snug">{job.role}</h3>
            <p className="shrink-0 font-semibold tabular-nums text-muted-foreground">
              {job.period}
              {job.current && <span className="sr-only"> (current)</span>}
            </p>
          </div>
          <p className={cn("font-medium", dot[job.field].text)}>{job.company}</p>
          <ul className="mt-3 max-w-2xl list-disc space-y-1.5 pl-5 text-muted-foreground marker:text-primary/50">
            {job.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>

    <div className="mt-14 grid gap-6 sm:grid-cols-2">
      {extras.map((group) => (
        <div key={group.title} className="panel p-6">
          <h3 className="text-xl font-bold">{group.title}</h3>
          <ul className="mt-4 space-y-4">
            {group.items.map((item) => (
              <li key={item.name}>
                <p className="font-semibold leading-snug">{item.name}</p>
                <p className="text-muted-foreground">
                  {[item.detail, item.period].filter(Boolean).join(", ")}
                </p>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
);

export default ExperienceSection;
