import { renderMarkdown } from "./markdown.js";

const overlay = document.querySelector("#documentationModal");
const dialog = overlay?.querySelector(".documentation-dialog");
const closeButton = overlay?.querySelector("#documentationClose");
const title = overlay?.querySelector("#documentationTitle");
const section = overlay?.querySelector("#documentationSection");
const content = overlay?.querySelector("#documentationContent");

let previousOverflow = "";
let pageScrollLocked = false;
let previouslyFocused = null;
let loadRequest = 0;

function lockPageScroll() {
  if (pageScrollLocked) return;
  previousOverflow = document.body.style.overflow;
  document.body.style.overflow = "hidden";
  pageScrollLocked = true;
}

function unlockPageScroll() {
  if (!pageScrollLocked) return;
  document.body.style.overflow = previousOverflow;
  pageScrollLocked = false;
}

export function closeDocumentation() {
  if (!overlay || !overlay.classList.contains("open")) return;

  loadRequest += 1;
  overlay.classList.remove("open");
  overlay.setAttribute("aria-hidden", "true");
  unlockPageScroll();
  if (previouslyFocused?.isConnected) previouslyFocused.focus();
}

export async function openDocumentation(documentation, trigger = document.activeElement) {
  if (!overlay || !dialog || !closeButton || !title || !section || !content) {
    throw new Error("SOC Recall: documentation modal is missing.");
  }

  previouslyFocused = trigger instanceof HTMLElement ? trigger : document.activeElement;
  const requestId = ++loadRequest;

  title.textContent = documentation.title;
  section.textContent = documentation.section;
  content.className = "documentation-loading";
  content.textContent = "Ładowanie dokumentacji…";

  overlay.classList.add("open");
  overlay.setAttribute("aria-hidden", "false");
  lockPageScroll();
  closeButton.focus();

  try {
    const response = await fetch(documentation.source, {
      headers: { Accept: "text/markdown,text/plain;q=0.9" },
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const markdown = await response.text();

    if (requestId !== loadRequest) return;
    content.className = "documentation-markdown";
    content.innerHTML = renderMarkdown(markdown, documentation.source);
  } catch (error) {
    if (requestId !== loadRequest) return;
    console.error(error);
    content.className = "documentation-error";
    content.textContent = "Nie udało się pobrać dokumentacji. Spróbuj ponownie później.";
  }
}

if (overlay && dialog && closeButton) {
  closeButton.addEventListener("click", closeDocumentation);

  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) closeDocumentation();
  });

  dialog.addEventListener("click", (event) => {
    event.stopPropagation();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closeDocumentation();
      return;
    }

    if (event.key !== "Tab" || !overlay.classList.contains("open")) return;

    const focusable = dialog.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    if (focusable.length === 0) {
      event.preventDefault();
      closeButton.focus();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) {
      event.preventDefault();
      first.focus();
    }
  });
}
