import { DOCUMENTATION_REGISTRY } from "./documentation-registry.js";

const root = document.querySelector("[data-document]");
if (!root) throw new Error("SOC Recall: documentation root is missing.");

const documentId = root.dataset.document;
const entries = Object.entries(DOCUMENTATION_REGISTRY);
const match = entries.find(([, doc]) => doc.path === `/docs/${documentId}/`);

if (!match) {
  document.querySelector("#docTitle").textContent = "Dokumentacja nie została znaleziona";
  document.querySelector("#docContent").textContent = "Nie istnieje mapowanie dla tego adresu.";
} else {
  const [, doc] = match;
  document.title = `${doc.title} — SOC Recall`;
  document.querySelector("#docTitle").textContent = doc.title;
  document.querySelector("#docSection").textContent = doc.section;
  loadMarkdown(doc.source);
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderInline(source) {
  let text = escapeHtml(source);

  text = text.replace(/`([^`]+)`/g, "<code>$1</code>");
  text = text.replace(/\[([^\]]+)\]\(([^\s)]+)\)/g, (_, label, href) => {
    const safeLabel = label;
    const safeHref = href;
    if (/^(javascript|data|vbscript):/i.test(safeHref)) return safeLabel;

    const internal = safeHref.startsWith("/") || safeHref.startsWith("./") || safeHref.startsWith("../") || safeHref.startsWith("#");
    if (internal) return `<a href="${safeHref}">${safeLabel}</a>`;
    return `<a href="${safeHref}" target="_blank" rel="noopener noreferrer">${safeLabel}</a>`;
  });
  text = text.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  text = text.replace(/__([^_]+)__/g, "<strong>$1</strong>");
  text = text.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  text = text.replace(/_([^_]+)_/g, "<em>$1</em>");
  return text;
}

export function renderMarkdown(markdown) {
  const lines = markdown.replace(/\r\n?/g, "\n").split("\n");
  const output = [];
  let paragraph = [];
  let listType = null;
  let listItems = [];

  const flushParagraph = () => {
    if (!paragraph.length) return;
    output.push(`<p>${renderInline(paragraph.join(" "))}</p>`);
    paragraph = [];
  };

  const flushList = () => {
    if (!listType) return;
    const tag = listType;
    output.push(`<${tag}>${listItems.map((item) => `<li>${renderInline(item)}</li>`).join("")}</${tag}>`);
    listType = null;
    listItems = [];
  };

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];

    if (line.startsWith("```")) {
      flushParagraph();
      flushList();
      const language = line.slice(3).trim();
      const code = [];
      index += 1;
      while (index < lines.length && !lines[index].startsWith("```")) {
        code.push(lines[index]);
        index += 1;
      }
      const languageClass = /^[a-z0-9_-]+$/i.test(language) ? ` class="language-${escapeHtml(language)}"` : "";
      output.push(`<pre><code${languageClass}>${escapeHtml(code.join("\n"))}</code></pre>`);
      continue;
    }

    if (!line.trim()) {
      flushParagraph();
      flushList();
      continue;
    }

    const heading = line.match(/^(#{1,3})\s+(.+)$/);
    if (heading) {
      flushParagraph();
      flushList();
      const level = heading[1].length;
      output.push(`<h${level}>${renderInline(heading[2])}</h${level}>`);
      continue;
    }

    if (/^---+$/.test(line.trim())) {
      flushParagraph();
      flushList();
      output.push("<hr>");
      continue;
    }

    const unordered = line.match(/^[-*+]\s+(.+)$/);
    if (unordered) {
      flushParagraph();
      if (listType !== "ul") {
        flushList();
        listType = "ul";
      }
      listItems.push(unordered[1]);
      continue;
    }

    const ordered = line.match(/^\d+[.)]\s+(.+)$/);
    if (ordered) {
      flushParagraph();
      if (listType !== "ol") {
        flushList();
        listType = "ol";
      }
      listItems.push(ordered[1]);
      continue;
    }

    flushList();
    paragraph.push(line);
  }

  flushParagraph();
  flushList();
  return output.join("\n");
}

async function loadMarkdown(source) {
  const content = document.querySelector("#docContent");
  content.className = "doc-loading";
  content.textContent = "Ładowanie dokumentacji…";

  try {
    const response = await fetch(source, { headers: { Accept: "text/markdown,text/plain;q=0.9" } });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const markdown = await response.text();
    content.className = "doc-content";
    content.innerHTML = renderMarkdown(markdown);
  } catch (error) {
    console.error(error);
    content.className = "doc-error";
    content.textContent = "Nie udało się załadować dokumentu Markdown.";
  }
}
