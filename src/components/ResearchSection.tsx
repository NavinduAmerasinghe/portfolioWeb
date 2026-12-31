import { ExternalLink } from "lucide-react";
import Section from "@/components/Section";

const publications = [
  {
    title:
      "Real-Time Road Safety: A Web and Mobile Application Approach to Mitigating Animal-Vehicle Conflicts in Sri Lanka",
    authors:
      "Amerasinghe, N.D.K.; Jayakody, Anuradha (Professor); Pradeep Kumara, P.K.P.M.",
    journal:
      "International Journal of Innovative Science and Research Technology (IJISRT)",
    year: "2024",
    abstract:
      "This study presents a real-time road safety system combining web and mobile applications to mitigate animal-vehicle conflicts in Sri Lanka. The solution integrates geofencing, live alerts, and intelligent monitoring to improve driver awareness and reduce wildlife collisions in high-risk areas.",
    url: "https://www.scribd.com/document/785090682/Real-Time-Road-Safety-A-Web-and-Mobile-Application-Approach-to-Mitigating-Animal-Vehicle-Conflicts-in-Sri-Lanka",
    tags: [
      "Road Safety",
      "Animal-Vehicle Collision",
      "Web & Mobile Applications",
      "Geofencing",
      "IoT",
    ],
  },
  {
    title:
      "IoT-Enhanced Smart Surveillance System for Wildlife Collision Prevention on Sri Lankan Roads",
    authors:
      "Amerasinghe, N.D.K.; Udara, I.W.A.S.; Somabandu, B.P.S.; Jayakody, J.A.B.U.; Amaraseena, N.; De Zoysa, R.",
    journal:
      "International Journal of Innovative Science and Research Technology (IJISRT)",
    year: "2023",
    abstract:
      "This paper proposes an IoT-enhanced smart surveillance system designed to prevent wildlife-vehicle collisions on Sri Lankan roads. The system integrates sensors, real-time monitoring, and alert mechanisms to detect animal presence and proactively warn drivers in wildlife-prone regions.",
    url: "https://www.scribd.com/document/681505017/IoT-Enhanced-Smart-Surveillance-System-for-Wildlife-Collision-Prevention-on-Sri-Lankan-Roads", 
    tags: [
      "IoT",
      "Smart Surveillance",
      "Wildlife Protection",
      "Embedded Systems",
      "Road Safety",
    ],
  },
  {
    title:
      "Problems Faced by the Agricultural Sector and Solutions for the Impending Food Crisis in Sri Lanka",
    authors:
      "Amerasinghe, N.D.K.; Udara, S.; Somabandu, B.P.S.; Jayakody, B.",
    journal:
      "International Journal of Engineering and Management Research (IJEMR)",
    year: "2022",
    abstract:
      "This research analyzes key challenges faced by Sri Lanka’s agricultural sector, including resource limitations, policy gaps, and technological constraints. It proposes strategic and technology-driven solutions to mitigate the impending food crisis and improve agricultural sustainability.",
    url: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4248740",
    tags: [
      "Agriculture",
      "Food Security",
      "Sustainability",
      "Policy Analysis",
      "Sri Lanka",
    ],
  },
];

const ResearchSection = () => (
  <Section
    id="research"
    title="Research publications"
    intro="Academic contributions and research work in software engineering and AI"
  >
    <ul className="space-y-12">
      {publications.map((pub) => (
        <li key={pub.title}>
          <h3 className="text-xl font-bold leading-snug">{pub.title}</h3>
          <p className="mt-2">{pub.authors}</p>
          <p className="text-muted-foreground">
            <cite>{pub.journal}</cite>, {pub.year}
          </p>
          <p className="mt-3 max-w-3xl text-muted-foreground">{pub.abstract}</p>
          <p className="mt-3">
            <span className="font-semibold">Topics </span>
            {pub.tags.join(", ")}
          </p>
          <a
            href={pub.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link mt-3 inline-flex items-center gap-2"
            aria-label={`Read the paper: ${pub.title}`}
          >
            <ExternalLink size={18} aria-hidden="true" />
            Read the paper
          </a>
        </li>
      ))}
    </ul>
  </Section>
);

export default ResearchSection;
