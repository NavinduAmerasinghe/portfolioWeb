import { BookOpen, Download, Github, Linkedin, Mail, PenLine } from "lucide-react";
import { Button } from "@/components/ui/button";
import profilePhoto from "@/assets/profile-photo-web.jpg";
import resume from "@/assets/CV_NavinduAmerasinghe.pdf";

const profiles = [
  { label: "GitHub", href: "https://github.com/NavinduAmerasinghe", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/navindu-amerasinghe/", icon: Linkedin },
  { label: "Email", href: "mailto:navinduamerasinghe@gmail.com", icon: Mail },
  { label: "Blog", href: "https://medium.com/@navinduamerasinghe", icon: PenLine },
  { label: "Stories", href: "https://stories-by-navindu.vercel.app/", icon: BookOpen },
];

const HeroSection = () => (
  <section className="hero-glow overflow-hidden">
    <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-16 pt-12 md:grid-cols-[minmax(0,1fr)_17rem] lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-20 lg:pb-24 lg:pt-20">
      <div>
        <h1 className="text-[2.75rem] font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
          <span className="text-brand">Navindu Amerasinghe</span>
        </h1>
        <p className="mt-5 font-display text-xl font-semibold text-foreground sm:text-2xl">
          Software Engineer, AI/ML &amp; MLOps Engineer
        </p>
        <p className="mt-4 max-w-xl text-lg text-muted-foreground">
          Crafting elegant solutions through clean code. Passionate about building
          scalable applications and creating seamless user experiences.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button size="lg" asChild>
            <a href="#projects">View my work</a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href={resume} download="CV_NavinduAmerasinghe.pdf">
              <Download aria-hidden="true" />
              Download CV
            </a>
          </Button>
        </div>

        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
          {profiles.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                className="inline-flex items-center gap-2 font-medium underline-offset-4 hover:text-primary hover:underline"
              >
                <Icon size={18} aria-hidden="true" className="text-primary" />
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <img
        src={profilePhoto}
        alt="Navindu Amerasinghe"
        width={840}
        height={1030}
        className="portrait mx-auto aspect-[5/6] w-[85%] max-w-xs rounded-xl object-cover object-top md:w-full md:max-w-none"
      />
    </div>
  </section>
);

export default HeroSection;
