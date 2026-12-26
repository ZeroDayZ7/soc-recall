import { marked } from "./vendor/marked.esm.module.js";
import DOMPurify from "./vendor/purify.module.js";

const ALLOWED_DOCUMENT_ROOT = "/docs/";

function resolveDocumentUrl(source, value) {
  if (!value) return null;
  if (/^(javascript|data|vbscript):/i.test(value.trim())) return null;

  const sourceUrl = new URL(source, window.location.origin);
  const resolved = value.startsWith("/")
    ? new URL(value, window.location.origin)
    : new URL(value, sourceUrl);

  if (resolved.origin !== window.location.origin) return null;
  if (!resolved.pathname.startsWith(ALLOWED_DOCUMENT_ROOT)) return null;
  return resolved.href;
}

export function renderMarkdown(markdown, source) {
  const rendered = marked.parse(markdown, {
    gfm: true,
    breaks: false,
  });

  const sanitized = DOMPurify.sanitize(rendered, {
    USE_PROFILES: { html: true },
  });

  const template = document.createElement("template");
  template.innerHTML = sanitized;

  template.content.querySelectorAll("img").forEach((image) => {
    const resolved = resolveDocumentUrl(source, image.getAttribute("src") || "");
    if (!resolved) {
      image.remove();
    } else {
      image.src = resolved;
      image.loading = "lazy";
      image.decoding = "async";
    }
  });

  template.content.querySelectorAll("a").forEach((link) => {
    const href = link.getAttribute("href") || "";
    if (href.startsWith("#")) return;

    if (/^https?:\/\//i.test(href) || /^mailto:/i.test(href)) {
      if (/^https?:\/\//i.test(href)) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
      return;
    }

    const resolved = resolveDocumentUrl(source, href);
    if (!resolved) {
      link.removeAttribute("href");
      link.setAttribute("aria-disabled", "true");
    } else {
      link.href = resolved;
    }
  });

  return template.innerHTML;
}
