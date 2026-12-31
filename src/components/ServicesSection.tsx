import Disclosure from "@/components/Disclosure";
import Section from "@/components/Section";

const services = [
  {
    title: "Website Design & Development",
    shortDesc: "Designing and deploying modern websites for businesses and individuals",
    services: [
      "Modern UI design for personal, portfolio, and business websites",
      "Responsive web design for desktop, tablet, and mobile",
      "Landing pages, company websites, and service websites",
      "Contact forms, email notifications, and basic automation",
      "Website deployment, hosting setup, and domain configuration",
      "Basic SEO setup and performance optimization",
    ],
  },
  {
    title: "Frontend Development",
    shortDesc: "Building responsive and scalable frontend applications",
    services: [
      "Develop web applications using React.js, Next.js, and TypeScript",
      "Create clean and responsive UIs using Tailwind CSS and JavaScript",
      "Integrate REST APIs and handle dynamic frontend workflows",
      "Build reusable components and maintainable frontend architecture",
      "Use Git, GitHub, and Docker for version control and deployment",
    ],
  },
  {
    title: "Backend Development",
    shortDesc: "Developing secure APIs and backend systems",
    services: [
      "Build backend services using Node.js, Express.js, and FastAPI",
      "Design RESTful APIs and server-side business logic",
      "Work with MongoDB, MySQL, PostgreSQL, and Mongoose",
      "Implement authentication using JWT and OAuth",
      "Handle file uploads, validations, cron jobs, and background tasks",
      "Design clean and scalable backend architectures",
    ],
  },
  {
    title: "Full Stack Development",
    shortDesc: "Creating complete web applications from frontend to backend",
    services: [
      "Develop complete MERN stack web applications",
      "Connect frontend applications with secure backend APIs",
      "Design database models and application workflows",
      "Implement authentication, dashboards, forms, and admin panels",
      "Deploy full stack applications using Docker and cloud platforms",
    ],
  },
  {
    title: "AI, ML & MLOps",
    shortDesc: "Building data-driven AI solutions and ML workflows",
    services: [
      "Develop machine learning models using Python and Scikit-learn",
      "Work with data preprocessing, feature engineering, and model training",
      "Build MLOps pipelines using MLflow, Docker, and CI/CD concepts",
      "Create data pipelines using PySpark and Delta Lake",
      "Support AI dashboards, prediction systems, and model tracking workflows",
    ],
  },
  {
    title: "Mobile Application Development",
    shortDesc: "Building simple and scalable mobile applications",
    services: [
      "Develop cross-platform mobile applications using React Native and Flutter",
      "Build reusable UI components and responsive mobile layouts",
      "Integrate REST APIs and backend services",
      "Implement basic state management and mobile app workflows",
      "Support testing, debugging, and deployment preparation",
    ],
  },
];

const ServicesSection = () => (
  <Section
    id="services"
    title="Services"
    intro="Professional services I offer to help bring your ideas to life"
    tinted
  >
    {services.map((service) => (
      <Disclosure
        key={service.title}
        title={service.title}
        subtitle={service.shortDesc}
        points={service.services}
      />
    ))}
  </Section>
);

export default ServicesSection;
