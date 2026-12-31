import { ExternalLink, Github } from "lucide-react";
import PipelineDiagram from "@/components/PipelineDiagram";
import Section from "@/components/Section";
import { cn } from "@/lib/utils";
import certx360 from "./images/certx360.png";
import fnWeather from "./images/fnweather.png";
import posys from "./images/possys.png";
import mlops from "./images/mlops.png";
import eduChat from "./images/educhat.jpg";
import rp from "./images/rp.png";
import emotepulse from "./images/emotepulse.png";
import visa from "./images/visa.png";
import xray from "./images/xray.png";

type Project = {
  title: string;
  description: string;
  technologies: string[];
  github?: string;
  live?: string;
  featured: boolean;
  category: string;
  image?: string;
};

const projects: Project[] = [
  {
    title: "AIKO – AI-Driven Traffic Analytics",
    description:
      "A research project by Tampere University, TAMK and Fintraffic. I built an open-source MLOps pipeline that turns Finnish road sensor data into short-term traffic forecasts, with a Bronze–Silver–Gold data architecture, tracked and versioned models, and dashboards for exploring the results.",
    technologies: [
      "Python",
      "PySpark",
      "Delta Lake",
      "SeaweedFS",
      "LightGBM",
      "MLflow",
      "Grafana",
      "Docker",
      "React",
      "TypeScript",
    ],
    featured: true,
    category: "AI/ML",
  },
  {
    title: "Wildlife Collision Prevention MLOps Platform",
    description: `
Designed and developed an end-to-end MLOps platform for wildlife collision risk prediction and road safety analytics. The platform leverages modern data engineering, machine learning, and cloud-native technologies to support scalable data processing, model development, and deployment workflows.
`,
  technologies: [
    "Python",
    "Apache Spark",
    "Databricks",
    "Delta Lake",
    "MLflow",
    "GitLab CI/CD",
    "Docker",
    "SeaweedFS",
    "FastAPI",
    "PostgreSQL",
    "Machine Learning",
    "Data Engineering",
    "MLOps",
    "Cloud Computing"
  ],
    image: mlops,
    featured: true,
    category: "AI/ML",
  },
    {
    title: "EduChat – AI-Powered Learning Platform for Tampere University",
    description: `
EduChat is an AI-enhanced learning support platform integrated with Tampere University's Plussa Learning Management System (LMS). The system leverages Retrieval-Augmented Generation (RAG) and Large Language Models (LLMs) to provide context-aware learning assistance, conversational exercises, and analytics for educators.
`,
technologies: [
  "Large Language Models (LLMs)",
  "Retrieval-Augmented Generation (RAG)",
  "Full-Stack Development",
  "Python",
  "Django",
  "PostgreSQL",
  "Artificial Intelligence (AI)"
],
    image: eduChat,
    featured: true,
    category: "AI/ML",
  },
    {
    title: "Smart Road Weather Dashboard",
    description:
      "The Smart Road Weather Dashboard is a web-based application designed to provide real-time weather, road condition, and traffic information for users across Finland. By integrating data from the Finnish Meteorological Institute (FMI) and Digitraffic, the system helps users make safer travel decisions by presenting accurate, timely, and location-specific insights through an interactive dashboard.",
    technologies: ["React", "Redux", "Java(Spring Boot)", "FMI API", "Digitraffic"],
    image: fnWeather,
    featured: false,
    category: "AI/ML",
  },
  {
    title: "EmotePulse Live",
    description:
      "A real-time audience reaction analytics platform built using modern distributed system architecture and event-driven communication.",
    technologies: ["Next.js", "AMQP", "RabbitMQ", "Node.js", "Nginx Reverse Proxy", "WebSocket"],
    image: emotepulse,
    github: "https://github.com/NavinduAmerasinghe/EmotePulse-Live",
    live: "https://www.youtube.com/watch?v=jCfegf6E7zQ",
    featured: true,
    category: "Web",
  },
    {
    title: "CertX360 IOT Project",
    description:
      "Developed an IoT smart farming platform that helps farmers to boost yields, ensure food quality and safety, and enable full process traceability.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "D3.js", "WebSocket"],
    image: certx360,
    featured: true,
    category: "Web",
  },
  {
    title: "Final Year Research",
    description:
      "A Web and Mobile application with an IoT device for real-time road safety alerts to prevent animal–vehicle conflicts in Sri Lanka.",
    technologies: [
      "React.js",
      "Node.js",
      "MongoDB",
      "Express.js",
      "Bootstrap",
      "Firebase",
      "Docker",
      "React Native",
    ],
    image: rp,
     live: "https://www.youtube.com/watch?v=PJ-7MsQvMEI",
    featured: true,
    category: "AI/ML",
  },
  {
    title: "Enhanced POS System",
    description:
      "POS (Point of Sale) system is designed to streamline retail or service-based transactions, integrating core functionalities such as inventory management, billing, payment processing, and customer data handling. With a user-friendly interface, it ensures seamless sales operations while incorporating features like cart management, product additions, and multiple payment options.",
    technologies: ["React", "Node.js", "MongoDB", "Stripe", "Tailwind CSS"],
    image: posys,
    featured: false,
    category: "Web",
  },
  {
    title: "LLM Fine-Tuning & Deployment Project",
    description:
      "Developed a medical X-ray diagnosis web application by training a CNN model using PyTorch and integrating it into a Flask backend. Evaluated model performance and explored real-world deployment considerations.",
    technologies: ["Python", "PyTorch", "CNN", "Flask", "Machine Learning"],
    image: xray,
    featured: false,
    category: "AI/ML",
  },

  {
    title: "Visa Approval Prediction – Machine Learning Project",
    description:
      "Designed and evaluated multiple machine learning classifiers, including a custom ANN, for structured data prediction. Containerized and deployed the full ML pipeline using Docker with CI/CD-oriented deployment considerations.",
    technologies: ["Python", "Machine Learning", "ANN", "Docker", "CI/CD"],
    image: visa,
    featured: false,
    category: "AI/ML",
  },
  {
    title: "Secure AI Programming Assistant for Vulnerability Detection",
    description:
      "A full-stack application where developers upload code and receive vulnerability analysis and secure coding recommendations. Combines static analysis tools, a retrieval-based knowledge system and a DevSecOps pipeline.",
    technologies: ["React", "Node.js", "RAG", "Semgrep", "Bandit", "Docker", "CI/CD"],
    github: "https://github.com/NavinduAmerasinghe/secure-ai-assistant",
    featured: false,
    category: "AI/ML",
  },
  {
    title: "MLOps Pipeline for Climate Forecasting & DataOps Automation",
    description:
      "An end-to-end pipeline with full data and model versioning, automated training and validation through CI/CD, and time-series models with engineered features.",
    technologies: ["DVC", "MLflow", "GitHub Actions", "Python", "Scikit-learn", "Docker"],
    featured: false,
    category: "AI/ML",
  },
];

const ProjectLinks = ({ project }: { project: Project }) =>
  project.github || project.live ? (
    <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link inline-flex items-center gap-2"
          aria-label={`Source code of ${project.title}`}
        >
          <Github size={18} aria-hidden="true" />
          Source code
        </a>
      )}
      {project.live && (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link inline-flex items-center gap-2"
          aria-label={`Watch the demo of ${project.title}`}
        >
          <ExternalLink size={18} aria-hidden="true" />
          Watch demo
        </a>
      )}
    </p>
  ) : null;

const Technologies = ({ project }: { project: Project }) => (
  <ul aria-label="Built with" className="mt-4 flex flex-wrap gap-2">
    {project.technologies.map((tech) => (
      <li key={tech} className="rounded-md bg-primary/10 px-2.5 py-0.5 text-base text-[hsl(175_60%_72%)]">
        {tech}
      </li>
    ))}
  </ul>
);

const ProjectsSection = () => {
  const [lead, ...featured] = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <Section
      id="projects"
      title="Projects"
      intro="A selection of projects that showcase my skills and passion for building"
      tinted
      stacked
    >
      <article className="panel overflow-hidden">
        <div className="p-6 sm:p-10">
          <h3 className="text-2xl font-bold sm:text-3xl">{lead.title}</h3>
          <p className="mt-4 max-w-3xl text-lg text-muted-foreground">{lead.description}</p>
          <Technologies project={lead} />
          <ProjectLinks project={lead} />
        </div>
        <PipelineDiagram />
      </article>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        {featured.map((project) => (
          <article key={project.title} className="panel overflow-hidden first:md:col-span-2 first:md:grid first:md:grid-cols-2">
            {project.image && (
              <img
                src={project.image}
                alt=""
                loading="lazy"
                className={cn(
                  "aspect-[1.85] w-full bg-white object-top md:[article:first-child_&]:h-full",
                  project.image === eduChat ? "object-contain p-4" : "object-cover"
                )}
              />
            )}
            <div className="self-center p-6">
              <h3 className="text-xl font-bold leading-snug">{project.title}</h3>
              <p className="mt-2 text-muted-foreground">{project.description.trim()}</p>
              <Technologies project={project} />
              <ProjectLinks project={project} />
            </div>
          </article>
        ))}
      </div>

      <h3 className="mt-16 text-2xl font-bold">More projects</h3>
      <ul className="mt-6 grid gap-6 md:grid-cols-2">
        {others.map((project) => (
          <li key={project.title} className="panel p-6">
            <h4 className="text-lg font-bold leading-snug">{project.title}</h4>
            <p className="mt-2 text-muted-foreground">{project.description}</p>
            <Technologies project={project} />
            <ProjectLinks project={project} />
          </li>
        ))}
      </ul>
    </Section>
  );
};

export default ProjectsSection;
