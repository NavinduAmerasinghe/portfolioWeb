const links = [
  { label: "GitHub", href: "https://github.com/NavinduAmerasinghe" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/navindu-amerasinghe/" },
  { label: "Blog", href: "https://medium.com/@navinduamerasinghe" },
  { label: "Stories", href: "https://stories-by-navindu.vercel.app/" },
];

const Footer = () => (
  <footer className="border-t bg-background pb-24 pt-8 text-muted-foreground">
    <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 sm:flex-row sm:items-center sm:justify-between">
      <p>© {new Date().getFullYear()} Navindu Amerasinghe. All rights reserved.</p>
      <ul className="flex flex-wrap gap-6">
        {links.map((link) => (
          <li key={link.label}>
            <a href={link.href} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-primary hover:underline">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  </footer>
);

export default Footer;
