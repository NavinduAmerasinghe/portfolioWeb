import { Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const email = "navinduamerasinghe@gmail.com";

const ContactSection = () => (
  <section id="contact" aria-labelledby="contact-title" className="contact-glow border-t py-16 lg:py-24">
    <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
      <div>
        <h2 id="contact-title" className="text-3xl font-bold tracking-tight sm:text-4xl">
          Get in touch
        </h2>
        <p className="mt-4 max-w-md text-lg text-muted-foreground">
          I'm currently open to new opportunities and interesting projects. Whether you
          have a question or just want to say hi, my inbox is always open. I'll try my
          best to get back to you!
        </p>
        <Button size="lg" className="mt-8" asChild>
          <a href={`mailto:${email}`}>
            <Mail aria-hidden="true" />
            Email me
          </a>
        </Button>
      </div>

      <ul className="panel space-y-5 p-5 text-base sm:p-8 sm:text-lg">
        <li className="flex items-center gap-3 sm:gap-4">
          <Mail size={20} aria-hidden="true" className="shrink-0 text-primary" />
          <a href={`mailto:${email}`} className="break-all underline underline-offset-4">
            {email}
          </a>
        </li>
        <li className="flex items-center gap-3 sm:gap-4">
          <Phone size={20} aria-hidden="true" className="shrink-0 text-primary" />
          <a href="tel:+358449508069" className="underline underline-offset-4">
            +358 44 950 8069
          </a>
        </li>
        <li className="flex items-center gap-3 sm:gap-4">
          <MapPin size={20} aria-hidden="true" className="shrink-0 text-primary" />
          Tampere, Finland
        </li>
      </ul>
    </div>
  </section>
);

export default ContactSection;
