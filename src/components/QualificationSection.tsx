import Disclosure from "@/components/Disclosure";
import Section from "@/components/Section";

interface TimelineItem {
  id: string;
  title: string;
  institution: string;
  period: string;
  description: string;
  highlights: string[];
  link?: { label: string; url: string };
}

const educationData: TimelineItem[] = [
  {
    id: "msc",
    title:
      "M.Sc. in Software, Web & Cloud, Computing Sciences and Electrical Engineering",
    institution: "Tampere University, Finland",
    period: "2025 – Present",
    description:
      "Master’s studies focused on scalable software engineering, cloud-native systems, distributed architectures, DevOps, and modern web technologies, combining research-driven coursework with practical lab-based development.",
    highlights: [
      "Minor in Generative Artificial Intelligence (25 ECTS)",
      "Focus on scalable software engineering, cloud-native systems, distributed architectures, DevOps, and modern web technologies",
      "Experience designing complex software systems, big-data applications, IoT integrations, and secure software development",
      "Hands-on coursework with Software Engineering Research Center & GPTLab",
      "LLM fine-tuning, deep learning, AI fundamentals, and MLOps concepts",
      "Practical experience with neural networks, model training, evaluation, and LLM fine-tuning",
    ],
    link: {
      label: "Tampere University",
      url: "https://www.tuni.fi/en/study-with-us/software-web-cloud-computing-sciences-and-electrical-engineering",
    },
  },
  {
    id: "bsc",
    title:
      "B.Sc. (Hons) Information Technology — Specialization in Software Engineering",
    institution:
      "Sri Lanka Institute of Information Technology (SLIIT), Sri Lanka",
    period: "2020 – 2023",
    description:
      "Undergraduate degree specializing in Software Engineering, building strong foundations in software development and modern engineering practices through team projects and applied learning.",
    highlights: [
      "Specialization in Software Engineering",
      "Graduated with Second Upper Class Honours",
      "Served as project lead for multiple team-based web and mobile development projects",
    ],
    link: { label: "SLIIT University", url: "https://www.sliit.lk/" },
  },
];

const certificationsData: TimelineItem[] = [
  {
    id: "google-it-automation",
    title: "Google IT Automation with Python Professional Certificate",
    institution: "Google (Coursera)",
    period: "Completed",
    description:
      "Professional certificate covering Python automation, scripting, Git, troubleshooting, and basic IT systems skills for real-world automation tasks.",
    highlights: [
      "Python scripting for automation and system tasks",
      "Version control with Git and GitHub",
      "Troubleshooting and debugging techniques",
      "Automation concepts for IT workflows",
    ],
  },
  {
    id: "cs50-ai",
    title: "CS50’s Introduction to Artificial Intelligence with Python",
    institution: "HarvardX (edX)",
    period: "Completed",
    description:
      "Foundational AI course covering search, knowledge representation, machine learning, and reinforcement learning using Python.",
    highlights: [
      "AI fundamentals: search, optimization, and probabilistic reasoning",
      "Machine learning basics and model evaluation",
      "Hands-on Python assignments and problem solving",
    ],
  },
  {
    id: "azure-path",
    title: "Microsoft Azure Certifications Path (In Progress)",
    institution: "Microsoft",
    period: "Currently Following",
    description:
      "Following the Microsoft certification path to strengthen cloud fundamentals, administration, security, and DevOps capabilities on Azure.",
    highlights: [
      "AZ-900 (Azure Fundamentals)",
      "AZ-104 (Azure Administrator)",
      "AZ-500 (Azure Security Engineer)",
      "MS-900 (Microsoft 365 Fundamentals)",
      "MS-102 (Microsoft 365 Administrator)",
    ],
  },
  {
    id: "docker-cka",
    title: "Docker & CKA (Kubernetes) Certification",
    institution: "Docker / CNCF (Kubernetes)",
    period: "Planned / In Progress",
    description:
      "Building containerization and Kubernetes administration skills for deploying scalable applications using Docker and Kubernetes tooling.",
    highlights: [
      "Container fundamentals with Docker",
      "Kubernetes workloads, networking, and storage basics",
      "Cluster operations and deployment workflows",
    ],
  },
  {
    id: "ml-dl-python",
    title: "Machine Learning & Deep Learning with Python",
    institution: "Online Coursework",
    period: "Completed / Ongoing",
    description:
      "Coursework focused on ML and deep learning fundamentals with hands-on model building in Python using popular libraries.",
    highlights: [
      "Supervised/unsupervised learning basics",
      "Neural networks and training workflows",
      "Practical model experimentation in Python",
    ],
  },
];

const QualificationSection = () => (
  <Section id="qualification" title="Education" intro="Degrees and certifications">
    <ul className="space-y-10">
      {educationData.map((item) => (
        <li key={item.id}>
          <div className="flex flex-col gap-x-6 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="text-xl font-bold leading-snug">{item.title}</h3>
            <p className="shrink-0 font-semibold tabular-nums text-muted-foreground">{item.period}</p>
          </div>
          <p className="font-medium">
            {item.link ? (
              <a href={item.link.url} target="_blank" rel="noopener noreferrer" className="text-link">
                {item.institution}
              </a>
            ) : (
              item.institution
            )}
          </p>
          <p className="mt-3 max-w-3xl text-muted-foreground">{item.description}</p>
          <ul className="mt-3 max-w-3xl list-disc space-y-1.5 pl-5 text-muted-foreground marker:text-primary/50">
            {item.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </li>
      ))}
    </ul>

    <h3 className="mb-4 mt-14 text-2xl font-bold">Certifications</h3>
    {certificationsData.map((item) => (
      <Disclosure
        key={item.id}
        title={item.title}
        subtitle={`${item.institution}, ${item.period.toLowerCase()}`}
        description={item.description}
        points={item.highlights}
      />
    ))}
  </Section>
);

export default QualificationSection;
