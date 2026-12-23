export interface ContactValues {
  name: string;
  phone: string;
  email: string;
  product: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

export function validateContact(v: ContactValues): ContactErrors {
  const e: ContactErrors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  const digits = v.phone.replace(/[\s()+-]/g, "");
  if (!/^\d{10,13}$/.test(digits)) e.phone = "Enter a valid phone number (10–13 digits).";
  if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "Enter a valid email address, or leave it blank.";
  if (v.message.trim().length < 10) e.message = "Please tell us a little more (at least 10 characters).";
  return e;
}

export function contactToWhatsAppText(v: ContactValues): string {
  const lines = [`Hello, my name is ${v.name.trim()}.`];
  if (v.product.trim()) lines.push(`I am interested in: ${v.product.trim()}.`);
  lines.push(v.message.trim(), `Phone: ${v.phone.trim()}`);
  if (v.email.trim()) lines.push(`Email: ${v.email.trim()}`);
  return lines.join("\n");
}
