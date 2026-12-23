import { useEffect } from "react";
import { siteConfig } from "@/config/site";

interface Props {
  title: string;
  description: string;
  image?: string;
}

function setMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

/** Lightweight per-page <title>, description and Open Graph tags (no extra dependency). */
export function Seo({ title, description, image = siteConfig.images.hero }: Props) {
  useEffect(() => {
    document.title = siteConfig.name;
    setMeta("name", "description", description);
    setMeta("property", "og:site_name", siteConfig.name);
    setMeta("property", "og:title", siteConfig.name);
    setMeta("property", "og:description", description);
    setMeta("property", "og:image", new URL(image, window.location.origin).toString());
    setMeta("property", "og:url", window.location.href);
    setMeta("name", "twitter:title", siteConfig.name);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", new URL(image, window.location.origin).toString());
  }, [title, description, image]);
  return null;
}
