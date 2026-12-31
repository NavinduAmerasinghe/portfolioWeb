import { EMAILJS } from "@/config/contact";

export type ContactMessage = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

/** Sends the message through EmailJS. Throws if it was not accepted. */
export async function sendMessage({ name, email, subject, message }: ContactMessage) {
  const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    signal: AbortSignal.timeout(15000),
    body: JSON.stringify({
      service_id: EMAILJS.serviceId,
      template_id: EMAILJS.templateId,
      user_id: EMAILJS.publicKey,
      template_params: {
        from_name: name,
        from_email: email,
        reply_to: email,
        to_name: "Navindu Amerasinghe",
        header: subject,
        // The sender is repeated here in case the template leaves it out.
        message: `${message}\n\nFrom: ${name} <${email}>`,
      },
    }),
  });

  if (!response.ok) {
    throw new Error(`EmailJS ${response.status}: ${await response.text()}`);
  }
}
