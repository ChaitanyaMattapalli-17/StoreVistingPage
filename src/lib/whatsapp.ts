import { siteConfig } from "@/config/site";

/** Build a wa.me link with a prefilled message. Works with or without a configured number. */
export function whatsappLink(message: string, number: string = siteConfig.whatsappNumber): string {
  const digits = number.replace(/\D/g, "");
  const base = digits ? `https://wa.me/${digits}` : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function productEnquiryMessage(productName: string): string {
  return `Hello, I am interested in ${productName}. Please share availability and details.`;
}

export function productEnquiryLink(productName: string): string {
  return whatsappLink(productEnquiryMessage(productName));
}

export const generalEnquiryLink = () =>
  whatsappLink("Hello, I would like to enquire about your products.");
