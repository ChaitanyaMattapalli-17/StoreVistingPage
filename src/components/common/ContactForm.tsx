import { useId, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { products } from "@/data/products";
import { contactToWhatsAppText, validateContact, type ContactErrors, type ContactValues } from "@/lib/contactForm";
import { whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting";

const empty: ContactValues = { name: "", phone: "", email: "", product: "", message: "" };

const input =
  "mt-2 block min-h-12 w-full border bg-paper px-4 py-3 text-base text-ink placeholder:text-ink/40 focus:outline-none transition-colors";

export function ContactForm() {
  const [params] = useSearchParams();
  const uid = useId();
  const [values, setValues] = useState<ContactValues>({ ...empty, product: params.get("product") ?? "" });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [honeypot, setHoneypot] = useState("");

  const set = (k: keyof ContactValues) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };
  const blur = (k: keyof ContactValues) => () => {
    const e = validateContact(values)[k];
    setErrors((er) => ({ ...er, [k]: e }));
  };

  function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    if (honeypot) return; // bot
    setStatus("submitting");
    window.location.assign(waHref);
  }

  const waHref = whatsappLink(contactToWhatsAppText(values));

  const field = (k: keyof ContactValues, label: string, opts: { type?: string; required?: boolean; autoComplete?: string; inputMode?: "tel" | "email" | "text"; placeholder?: string; list?: string; hint?: string } = {}) => (
    <div>
      <label htmlFor={`${uid}-${k}`} className="text-[0.72rem] font-semibold uppercase tracking-[0.16em]">
        {label} {opts.required ? <span aria-hidden className="text-bronze">*</span> : <span className="font-normal normal-case tracking-normal text-ink/50">(optional)</span>}
      </label>
      <input
        id={`${uid}-${k}`}
        name={k}
        type={opts.type ?? "text"}
        inputMode={opts.inputMode}
        autoComplete={opts.autoComplete}
        placeholder={opts.placeholder}
        list={opts.list}
        required={opts.required}
        aria-required={opts.required}
        aria-invalid={!!errors[k]}
        aria-describedby={errors[k] ? `${uid}-${k}-err` : undefined}
        value={values[k]}
        onChange={set(k)}
        onBlur={blur(k)}
        className={cn(input, errors[k] ? "border-red-800" : "border-ink/25 focus:border-ink")}
      />
      {errors[k] && <p id={`${uid}-${k}-err`} className="mt-1.5 text-sm text-red-800">{errors[k]}</p>}
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6" aria-describedby={`${uid}-status`}>
      <div className="grid gap-6 sm:grid-cols-2">
        {field("name", "Name", { required: true, autoComplete: "name" })}
        {field("phone", "Phone number", { required: true, type: "tel", inputMode: "tel", autoComplete: "tel", placeholder: "e.g. 98765 43210" })}
      </div>
      {field("email", "Email", { type: "email", inputMode: "email", autoComplete: "email" })}
      <div>
        {field("product", "Product interested in", { list: `${uid}-products`, placeholder: "Start typing a product name" })}
        <datalist id={`${uid}-products`}>{products.map((p) => <option key={p.id} value={p.name} />)}</datalist>
      </div>
      <div>
        <label htmlFor={`${uid}-message`} className="text-[0.72rem] font-semibold uppercase tracking-[0.16em]">Message <span aria-hidden className="text-bronze">*</span></label>
        <textarea
          id={`${uid}-message`}
          name="message"
          rows={5}
          required
          aria-required
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? `${uid}-message-err` : undefined}
          value={values.message}
          onChange={set("message")}
          onBlur={blur("message")}
          className={cn(input, "resize-y", errors.message ? "border-red-800" : "border-ink/25 focus:border-ink")}
        />
        {errors.message && <p id={`${uid}-message-err`} className="mt-1.5 text-sm text-red-800">{errors.message}</p>}
      </div>

      {/* Honeypot — hidden from people, tempting to bots */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Leave this empty<input tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} /></label>
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex min-h-12 w-full items-center justify-center gap-3 bg-ink px-8 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-bronze disabled:opacity-60 sm:w-auto"
      >
        {status === "submitting" ? (<><Loader2 aria-hidden className="h-4 w-4 animate-spin" /> Sending…</>) : "Send Enquiry"}
      </button>
    </form>
  );
}
