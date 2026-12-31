import { ChevronDown } from "lucide-react";

type DisclosureProps = {
  title: string;
  subtitle: string;
  description?: string;
  points: string[];
};

const Disclosure = ({ title, subtitle, description, points }: DisclosureProps) => (
  <details className="group border-t border-border last:border-b">
    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4">
      <span>
        <span className="block font-display text-lg font-bold leading-snug text-foreground">{title}</span>
        <span className="block text-muted-foreground">{subtitle}</span>
      </span>
      <ChevronDown
        aria-hidden="true"
        className="shrink-0 text-primary transition-transform group-open:rotate-180 motion-reduce:transition-none"
        size={22}
      />
    </summary>
    <div className="max-w-3xl pb-6 text-muted-foreground">
      {description && <p className="mb-3">{description}</p>}
      <ul className="list-disc space-y-1.5 pl-5 marker:text-primary/50">
        {points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </div>
  </details>
);

export default Disclosure;
