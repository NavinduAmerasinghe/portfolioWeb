import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionProps = {
  id: string;
  title: string;
  intro?: string;
  tinted?: boolean;
  /** Puts the heading above the content instead of beside it. */
  stacked?: boolean;
  children: ReactNode;
};

const Section = ({ id, title, intro, tinted, stacked, children }: SectionProps) => (
  <section
    id={id}
    aria-labelledby={`${id}-title`}
    className={cn("py-16 lg:py-24", tinted && "bg-muted")}
  >
    <div
      className={cn(
        "mx-auto max-w-6xl px-6",
        !stacked && "lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14"
      )}
    >
      <div className="mb-10">
        <div className={cn(!stacked && "lg:sticky lg:top-28")}>
          <h2 id={`${id}-title`} className="text-3xl font-bold tracking-tight">
            {title}
          </h2>
          {intro && <p className="mt-2 max-w-xl text-muted-foreground">{intro}</p>}
        </div>
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  </section>
);

export default Section;
