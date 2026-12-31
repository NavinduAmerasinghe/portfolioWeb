import { useState } from "react";
import { ExternalLink, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#research", label: "Research" },
  { href: "#skills", label: "Skills" },
  { href: "#qualification", label: "Education" },
  { href: "#services", label: "Services" },
];

const storiesUrl = "https://stories-by-navindu.vercel.app/";

const Navigation = () => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b bg-background">
      <nav aria-label="Main" className="mx-auto max-w-6xl px-6">
        <div className="flex h-16 items-center justify-between gap-6">
          <a href="#" className="whitespace-nowrap font-display text-lg font-bold text-brand">
            Navindu Amerasinghe
          </a>

          <div className="hidden items-center gap-6 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-base font-medium text-muted-foreground hover:text-primary"
              >
                {link.label}
              </a>
            ))}
            <a
              href={storiesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-base font-medium text-muted-foreground hover:text-primary"
            >
              Stories
              <ExternalLink size={14} aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <Button size="sm" asChild>
              <a href="#contact">Contact</a>
            </Button>
          </div>

          <button
            type="button"
            className="-mr-2 p-2 text-foreground lg:hidden"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {open && (
          <ul id="mobile-menu" className="border-t py-3 lg:hidden">
            {[...navLinks, { href: "#contact", label: "Contact" }].map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={close} className="block py-2.5 text-lg font-medium text-foreground">
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={storiesUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={close}
                className="flex items-center gap-2 py-2.5 text-lg font-medium text-foreground"
              >
                Stories
                <ExternalLink size={16} aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          </ul>
        )}
      </nav>
    </header>
  );
};

export default Navigation;
