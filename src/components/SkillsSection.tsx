import { Brain, Cloud, Code2, Database, Layout, Server, Smartphone, Workflow, Wrench } from "lucide-react";
import Section from "@/components/Section";
import { cn } from "@/lib/utils";

const skillCategories = [
  {
    title: "Programming Languages",
    icon: Code2,
    color: "bg-sky",
    skills: [
      "Python",
      "JavaScript (ES6+)",
      "TypeScript",
      "Java",
      "PHP",
    ],
  },
  {
    title: "Frontend Development",
    icon: Layout,
    color: "bg-sky",
    skills: [
      "React",
      "Next.js",
      "Vue.js",
      "Angular",
      "Redux",
      "HTML",
      "CSS / SCSS",
    ],
  },
  {
    title: "Backend & APIs",
    icon: Server,
    color: "bg-sky",
    skills: [
      "Node.js",
      "Express.js",
      "Spring Boot",
      "C# / .NET",
      "Laravel",
      "REST APIs",
    ],
  },
  {
    title: "MLOps & Data",
    icon: Workflow,
    color: "bg-primary",
    skills: [
      "MLflow",
      "DVC",
      "PySpark",
      "Delta Lake",
      "DataOps",
      "ModelOps",
    ],
  },
  {
    title: "Machine Learning & AI",
    icon: Brain,
    color: "bg-primary",
    skills: [
      "TensorFlow",
      "PyTorch",
      "Scikit-learn",
      "Pandas",
      "ANN / CNN / RNN",
      "Time-series modeling",
      "RAG",
      "LLM integration",
    ],
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    color: "bg-primary",
    skills: [
      "Azure",
      "AWS",
      "Docker",
      "Kubernetes",
      "GitHub Actions",
      "GitHub / GitLab",
      "CI/CD",
    ],
  },
  {
    title: "Databases",
    icon: Database,
    color: "bg-violet",
    skills: [
      "SQL",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
      "Firebase",
    ],
  },
  {
    title: "Mobile Development",
    icon: Smartphone,
    color: "bg-violet",
    skills: [
      "React Native",
      "Flutter",
    ],
  },
  {
    title: "Platforms & Other Areas",
    icon: Wrench,
    color: "bg-violet",
    skills: [
      "Linux",
      "Arduino IDE",
      "Raspberry Pi",
      "IoT",
      "Agile / Scrum",
      "SDLC",
      "Jira",
      "Figma",
    ],
  },
];

const SkillsSection = () => (
  <Section id="skills" title="Technical skills" tinted stacked>
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {skillCategories.map(({ title, icon: Icon, color, skills }) => (
        <li key={title} className="panel p-6">
          <div className="flex items-center gap-3">
            <span
              className={cn(
                "grid h-10 w-10 shrink-0 place-items-center rounded-md text-primary-foreground shadow-[inset_0_1px_0_hsl(0_0%_100%/0.4),0_3px_0_hsl(220_30%_4%)]",
                color
              )}
            >
              <Icon size={20} aria-hidden="true" />
            </span>
            <h3 className="text-lg font-bold leading-snug">{title}</h3>
          </div>
          <p className="mt-4 text-muted-foreground">{skills.join(", ")}</p>
        </li>
      ))}
    </ul>
  </Section>
);

export default SkillsSection;
