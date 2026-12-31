import Section from "@/components/Section";

const facts = [
  { label: "Location", value: "Tampere, Finland" },
  { label: "Education", value: "MSc Software, Web & Cloud, Tampere University" },
  { label: "Focus", value: "MLOps, AI and full-stack development" },
  { label: "Background", value: "Industry and academic research" },
  { label: "Experience", value: "4+ years, 3 companies" },
  { label: "Projects", value: "25+ completed" },
  { label: "Status", value: "Open to opportunities" },
];

const AboutSection = () => (
  <Section id="about" title="About">
    <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_17rem]">
      <div className="space-y-5 text-lg">
        <p>
          I’m a Software Engineer and Master’s student with a strong
          background in full-stack development, AI-driven systems, and
          embedded technologies. I enjoy building scalable, reliable
          software that solves real-world problems and delivers meaningful
          impact.
        </p>
        <p>
          My experience spans web applications, machine learning workflows,
          IoT systems, and cloud-based platforms, combining clean code with
          thoughtful system design. I value collaboration, continuous
          learning, and translating complex ideas into practical solutions.
        </p>
        <p>
          I’m pursuing my MSc in Software, Web & Cloud Technologies at
          Tampere University, where I also work as a Research Assistant on
          AIKO, an AI-driven traffic analytics project with TAMK and
          Fintraffic. My research interests are DataOps, MLOps and data
          management for AI-based systems.
        </p>
      </div>
      <dl className="panel space-y-3 self-start p-5">
        {facts.map((fact) => (
          <div key={fact.label}>
            <dt className="text-base text-primary">{fact.label}</dt>
            <dd className="font-semibold leading-snug">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </Section>
);

export default AboutSection;
