import { useState, type ChangeEvent, type FormEvent } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CONTACT_EMAIL } from "@/config/contact";
import { sendMessage } from "@/lib/sendMessage";

const emptyForm = { name: "", email: "", subject: "", message: "" };

const fields = [
  { name: "name", label: "Name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "subject", label: "Subject", type: "text", autoComplete: "off" },
] as const;

const ContactSection = () => {
  const [form, setForm] = useState(emptyForm);
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    // Hidden field: people leave it empty, spam bots fill it in.
    if (website || status === "sending") return;

    setStatus("sending");
    try {
      await sendMessage(form);
      setForm(emptyForm);
      setStatus("sent");
    } catch (error) {
      console.error("Contact form:", error);
      setStatus("failed");
    }
  };

  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(
    form.message
  )}`;

  return (
    <section id="contact" aria-labelledby="contact-title" className="contact-glow border-t py-16 lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 id="contact-title" className="text-3xl font-bold tracking-tight sm:text-4xl">
            Get in touch
          </h2>
          <p className="mt-4 max-w-md text-lg text-muted-foreground">
            I'm currently open to new opportunities and interesting projects. Whether you
            have a question or just want to say hi, my inbox is always open. I'll try my
            best to get back to you!
          </p>
          <ul className="mt-8 space-y-4 text-lg">
            <li className="flex items-center gap-3">
              <Mail size={20} aria-hidden="true" className="shrink-0 text-primary" />
              <a href={`mailto:${CONTACT_EMAIL}`} className="break-all underline underline-offset-4">
                {CONTACT_EMAIL}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={20} aria-hidden="true" className="shrink-0 text-primary" />
              <a href="tel:+358449508069" className="underline underline-offset-4">
                +358 44 950 8069
              </a>
            </li>
            <li className="flex items-center gap-3">
              <MapPin size={20} aria-hidden="true" className="shrink-0 text-primary" />
              Tampere, Finland
            </li>
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 panel p-6 sm:p-8">
          {fields.map((field) => (
            <div key={field.name}>
              <label htmlFor={field.name} className="mb-1.5 block font-semibold">
                {field.label}
              </label>
              <Input
                id={field.name}
                name={field.name}
                type={field.type}
                autoComplete={field.autoComplete}
                value={form[field.name]}
                onChange={handleChange}
                required
                className="h-11 bg-background text-base md:text-base"
              />
            </div>
          ))}
          <div>
            <label htmlFor="message" className="mb-1.5 block font-semibold">
              Message
            </label>
            <Textarea
              id="message"
              name="message"
              rows={5}
              value={form.message}
              onChange={handleChange}
              required
              className="bg-background text-base md:text-base"
            />
          </div>
          <div className="hidden" aria-hidden="true">
            <label htmlFor="website">Website</label>
            <input
              id="website"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          <Button type="submit" size="lg" className="w-full" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Send message"}
          </Button>

          <div aria-live="polite">
            {status === "sent" && (
              <p className="font-semibold text-primary">Message sent. I'll reply to you by email.</p>
            )}
            {status === "failed" && (
              <p className="text-destructive">
                Your message wasn't sent. Try again, or{" "}
                <a href={mailto} className="font-semibold underline underline-offset-4">
                  send it from your email app
                </a>
                .
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
