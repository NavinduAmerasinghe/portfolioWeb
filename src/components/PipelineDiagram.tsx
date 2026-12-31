import { cn } from "@/lib/utils";

const steps = [
  { name: "Road sensor data", detail: "Live and historical", color: "bg-sky" },
  { name: "Bronze", detail: "Raw data", color: "bg-[#c98552]" },
  { name: "Silver", detail: "Cleaned data", color: "bg-[#c3ccd8]" },
  { name: "Gold", detail: "Model-ready data", color: "bg-[#f2c14b]" },
  { name: "Training", detail: "LightGBM models", color: "bg-violet" },
  { name: "MLflow", detail: "Tracking and model registry", color: "bg-violet" },
  { name: "Dashboards", detail: "Traffic forecasts", color: "bg-primary" },
];

const PipelineDiagram = () => (
  <figure className="border-t bg-background/60 p-6 sm:p-10">
    <figcaption className="font-display font-semibold">How data becomes a forecast</figcaption>
    <ol className="mt-5 lg:mt-6 lg:grid lg:grid-cols-7">
      {steps.map((step) => (
        <li key={step.name} className="group relative pb-5 pl-8 last:pb-0 lg:pb-0 lg:pl-0 lg:pr-4 lg:pt-8">
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-[0.4375rem] top-2 border-l-2 border-white/20 group-last:hidden lg:bottom-auto lg:left-0 lg:right-0 lg:top-[0.8125rem] lg:border-l-0 lg:border-t-2"
          />
          <span
            aria-hidden="true"
            className={cn(
              "absolute left-0 top-1.5 h-4 w-4 rounded-full shadow-[inset_0_2px_2px_hsl(0_0%_100%/0.45),0_2px_0_hsl(220_30%_4%)]",
              step.color
            )}
          />
          <span className="block font-semibold leading-snug">{step.name}</span>
          <span className="block text-base leading-snug text-muted-foreground">{step.detail}</span>
        </li>
      ))}
    </ol>
  </figure>
);

export default PipelineDiagram;
