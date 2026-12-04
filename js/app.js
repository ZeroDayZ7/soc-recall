import { SECURITY_DATA } from "./data.js";

const STORAGE_KEY = "sec_matrix_done_v1";

const elements = {
  app: document.querySelector("#app"),
  search: document.querySelector("#searchInput"),
  progress: document.querySelector("#progressText"),
  tooltip: document.querySelector("#tooltip"),
  tooltipTitle: document.querySelector("#ttTitle"),
  tooltipDesc: document.querySelector("#ttDesc"),
  tooltipExample: document.querySelector("#ttExample"),
};

function getValidSections() {
  if (!Array.isArray(SECURITY_DATA)) return [];

  return SECURITY_DATA
    .filter((section) => section && typeof section.category === "string")
    .map((section) => ({
      category: section.category,
      items: Array.isArray(section.items)
        ? section.items.filter((item) => item && typeof item.name === "string" && item.name.trim())
        : [],
    }));
}

const validSections = getValidSections();
const knownNames = new Set(validSections.flatMap((section) => section.items.map((item) => item.name)));

function loadProgress() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    const validStoredNames = Array.isArray(stored)
      ? stored.filter((name) => typeof name === "string" && knownNames.has(name))
      : [];
    return new Set(validStoredNames);
  } catch (error) {
    console.warn("Nie można odczytać postępów z localStorage.", error);
    return new Set();
  }
}

let doneSet = loadProgress();

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...doneSet]));
  } catch (error) {
    console.warn("Nie można zapisać postępów w localStorage.", error);
  }
  updateStats();
}

function getTotalItems() {
  return validSections.reduce((total, section) => total + section.items.length, 0);
}

function updateStats() {
  elements.progress.textContent = `${doneSet.size} / ${getTotalItems()}`;
}

function showTooltip(item, anchor, event) {
  elements.tooltipTitle.textContent = item.name;
  elements.tooltipDesc.textContent = item.desc?.trim() || "Brak opisu — uzupełnij dane zagadnienia.";

  if (typeof item.example === "string" && item.example.trim()) {
    elements.tooltipExample.hidden = false;
    elements.tooltipExample.textContent = `Przykład: ${item.example}`;
  } else {
    elements.tooltipExample.hidden = true;
    elements.tooltipExample.textContent = "";
  }

  elements.tooltip.classList.add("visible");
  elements.tooltip.setAttribute("aria-hidden", "false");

  if (event?.clientX >= 0 && event?.clientY >= 0) {
    moveTooltip(event.clientX, event.clientY);
  } else {
    const rect = anchor.getBoundingClientRect();
    moveTooltip(rect.left + rect.width / 2, rect.bottom);
  }
}

function moveTooltip(clientX, clientY) {
  const viewportPadding = 8;
  const pointerOffset = 14;
  const rect = elements.tooltip.getBoundingClientRect();

  let x = clientX + pointerOffset;
  let y = clientY + pointerOffset;

  if (x + rect.width > window.innerWidth - viewportPadding) {
    x = clientX - rect.width - pointerOffset;
  }
  if (y + rect.height > window.innerHeight - viewportPadding) {
    y = clientY - rect.height - pointerOffset;
  }

  elements.tooltip.style.left = `${Math.max(viewportPadding, Math.min(x, window.innerWidth - rect.width - viewportPadding))}px`;
  elements.tooltip.style.top = `${Math.max(viewportPadding, Math.min(y, window.innerHeight - rect.height - viewportPadding))}px`;
}

function hideTooltip() {
  elements.tooltip.classList.remove("visible");
  elements.tooltip.setAttribute("aria-hidden", "true");
}

function matchesSearch(item, query) {
  if (!query) return true;
  return [item.name, item.desc, item.example]
    .some((value) => typeof value === "string" && value.toLowerCase().includes(query));
}

function createItem(item) {
  const li = document.createElement("li");
  li.className = doneSet.has(item.name) ? "done" : "";

  const label = document.createElement("label");
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = doneSet.has(item.name);
  checkbox.setAttribute("aria-label", `Oznacz jako opanowane: ${item.name}`);

  const span = document.createElement("span");
  span.className = "label";
  span.textContent = item.name;

  label.append(checkbox, span);
  li.appendChild(label);

  checkbox.addEventListener("change", () => {
    if (checkbox.checked) {
      doneSet.add(item.name);
      li.classList.add("done");
    } else {
      doneSet.delete(item.name);
      li.classList.remove("done");
    }
    saveProgress();
  });

  li.addEventListener("mouseenter", (event) => showTooltip(item, li, event));
  li.addEventListener("mousemove", (event) => moveTooltip(event.clientX, event.clientY));
  li.addEventListener("mouseleave", hideTooltip);
  li.addEventListener("focusin", () => showTooltip(item, li));
  li.addEventListener("focusout", hideTooltip);

  return li;
}

function createEmptyState(query) {
  const empty = document.createElement("section");
  empty.className = "empty-state";
  empty.setAttribute("role", "status");

  const title = document.createElement("strong");
  title.textContent = "Brak wyników";
  const description = document.createElement("span");
  description.textContent = `Nie znaleziono pojęć dla zapytania „${query}”.`;

  empty.append(title, description);
  return empty;
}

function render(filter = "") {
  const query = filter.trim().toLowerCase();
  elements.app.replaceChildren();
  let resultCount = 0;

  validSections.forEach((section) => {
    const filteredItems = section.items.filter((item) => matchesSearch(item, query));
    if (filteredItems.length === 0) return;

    resultCount += filteredItems.length;
    const card = document.createElement("section");
    card.className = "card";

    const heading = document.createElement("h2");
    heading.textContent = section.category;

    const list = document.createElement("ul");
    filteredItems.forEach((item) => list.appendChild(createItem(item)));

    card.append(heading, list);
    elements.app.appendChild(card);
  });

  if (resultCount === 0) {
    elements.app.appendChild(createEmptyState(filter.trim()));
  }

  updateStats();
}

elements.search.addEventListener("input", (event) => render(event.target.value));
window.addEventListener("scroll", hideTooltip, { passive: true });
window.addEventListener("resize", hideTooltip);

render();
