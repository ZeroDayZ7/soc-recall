import { KNOWLEDGE_DOMAINS } from "./domain-registry.js";
import { DOCUMENTATION_REGISTRY } from "./documentation-registry.js";
import { openDocumentation } from "./documentation-modal.js";
import { resolveRelatedEntries } from "./related-entries.js";

const STORAGE_KEY = "soc_recall_progress_v2";
const DOMAIN_STORAGE_KEY = "soc_recall_selected_domain_v1";

const elements = {
  app: document.querySelector("#app"),
  search: document.querySelector("#searchInput"),
  progress: document.querySelector("#progressText"),
  domainNav: document.querySelector("#domainNav"),
  tooltip: document.querySelector("#tooltip"),
  tooltipTitle: document.querySelector("#ttTitle"),
  tooltipDesc: document.querySelector("#ttDesc"),
  tooltipExample: document.querySelector("#ttExample"),
  tooltipRelated: document.querySelector("#ttRelated"),
  tooltipRelatedList: document.querySelector("#ttRelatedList"),
};

function validateRequiredDom() {
  const required = [
    ["app", "#app"],
    ["search", "#searchInput"],
    ["progress", "#progressText"],
    ["domainNav", "#domainNav"],
    ["tooltip", "#tooltip"],
    ["tooltipTitle", "#ttTitle"],
    ["tooltipDesc", "#ttDesc"],
    ["tooltipExample", "#ttExample"],
    ["tooltipRelated", "#ttRelated"],
    ["tooltipRelatedList", "#ttRelatedList"],
  ];
  const missing = required
    .filter(([name]) => !elements[name])
    .map(([, selector]) => selector);
  if (missing.length > 0) {
    throw new Error(
      `SOC Recall: missing required DOM element(s): ${missing.join(", ")}`,
    );
  }
}

function validateRegistry(registry) {
  const errors = [];
  const domainIds = new Set();
  const entryIds = new Map();
  const relationships = [];

  if (!Array.isArray(registry)) {
    return { valid: false, errors: ["KNOWLEDGE_DOMAINS must be an array."] };
  }
  if (registry.length === 0) {
    errors.push("KNOWLEDGE_DOMAINS must contain at least one domain.");
  }

  registry.forEach((domain, domainIndex) => {
    if (!domain || typeof domain !== "object") {
      errors.push(`Domain at index ${domainIndex}: domain is not an object.`);
      return;
    }

    const domainId = typeof domain.id === "string" ? domain.id.trim() : "";
    const domainLabel =
      typeof domain.label === "string" ? domain.label.trim() : "";

    if (!domainId) {
      errors.push(
        `Domain at index ${domainIndex}: explicit, non-empty id is required.`,
      );
    } else if (!/^[a-z0-9][a-z0-9_-]*$/i.test(domainId)) {
      errors.push(
        `Domain "${domainId}" at index ${domainIndex}: invalid domain id; use letters, digits, hyphens or underscores.`,
      );
    } else if (domainIds.has(domainId)) {
      errors.push(`Domain id "${domainId}" is duplicated.`);
    } else {
      domainIds.add(domainId);
    }

    if (!domainLabel) {
      errors.push(
        `Domain "${domainId || `[index ${domainIndex}]`}": label must be a non-empty string.`,
      );
    }
    if (!Array.isArray(domain.data)) {
      errors.push(
        `Domain "${domainId || `[index ${domainIndex}]`}": data must be an array.`,
      );
      return;
    }

    const domainEntryIds = new Set();
    domain.data.forEach((section, sectionIndex) => {
      const sectionName =
        section &&
        typeof section.category === "string" &&
        section.category.trim()
          ? section.category.trim()
          : `[section index ${sectionIndex}]`;

      if (!section || typeof section !== "object") {
        errors.push(
          `Domain "${domainId}" section ${sectionIndex}: section is not an object.`,
        );
        return;
      }
      if (typeof section.category !== "string" || !section.category.trim()) {
        errors.push(
          `Domain "${domainId}" section ${sectionIndex}: category must be a non-empty string.`,
        );
      }
      if (!Array.isArray(section.items)) {
        errors.push(
          `Domain "${domainId}", section "${sectionName}": items must be an array.`,
        );
        return;
      }

      section.items.forEach((item, itemIndex) => {
        const entryName =
          item && typeof item.name === "string" && item.name.trim()
            ? item.name.trim()
            : `[item index ${itemIndex}]`;
        const location = `Domain "${domainId}", section "${sectionName}", entry "${entryName}"`;

        if (!item || typeof item !== "object") {
          errors.push(`${location}: entry is not an object.`);
          return;
        }
        if (typeof item.name !== "string" || !item.name.trim()) {
          errors.push(`${location}: name must be a non-empty string.`);
        }

        const id = typeof item.id === "string" ? item.id.trim() : "";
        if (!id) {
          errors.push(`${location}: explicit, non-empty id is required.`);
        } else if (typeof item.id !== "string" || item.id !== id) {
          errors.push(
            `${location}: id must be a non-empty string without surrounding whitespace.`,
          );
        } else if (!/^[a-z0-9][a-z0-9._:-]*$/i.test(id)) {
          errors.push(
            `${location}: id "${id}" contains unsupported characters; use letters, digits, dots, colons, underscores or hyphens.`,
          );
        } else {
          if (domainEntryIds.has(id)) {
            errors.push(
              `${location}: duplicate id "${id}" within domain "${domainId}".`,
            );
          }
          domainEntryIds.add(id);

          if (entryIds.has(id)) {
            errors.push(
              `${location}: duplicate global id "${id}" (already used by "${entryIds.get(id)}").`,
            );
          } else {
            entryIds.set(id, location);
          }
        }

        if (item.desc !== undefined && typeof item.desc !== "string") {
          errors.push(`${location}: optional desc must be a string.`);
        }
        if (item.example !== undefined && typeof item.example !== "string") {
          errors.push(`${location}: optional example must be a string.`);
        }
        if (
          item.difficulty !== undefined &&
          !["beginner", "intermediate", "advanced"].includes(item.difficulty)
        ) {
          errors.push(
            `${location}: difficulty must be beginner, intermediate or advanced.`,
          );
        }
        if (item.tags !== undefined) {
          if (!Array.isArray(item.tags)) {
            errors.push(`${location}: optional tags must be an array.`);
          } else {
            const tags = new Set();
            item.tags.forEach((tag) => {
              if (typeof tag !== "string" || !tag.trim()) {
                errors.push(
                  `${location}: tags must contain non-empty strings.`,
                );
                return;
              }
              if (tags.has(tag)) {
                errors.push(`${location}: duplicate tag "${tag}".`);
              }
              tags.add(tag);
            });
          }
        }
        if (item.relatedIds !== undefined) {
          if (!Array.isArray(item.relatedIds)) {
            errors.push(`${location}: optional relatedIds must be an array.`);
          } else {
            const relatedIds = new Set();
            item.relatedIds.forEach((relatedId) => {
              if (typeof relatedId !== "string" || !relatedId.trim()) {
                errors.push(
                  `${location}: relatedIds must contain non-empty ID strings.`,
                );
                return;
              }
              if (relatedId === id) {
                errors.push(`${location}: relatedIds cannot contain its own id.`);
              }
              if (relatedIds.has(relatedId)) {
                errors.push(
                  `${location}: relatedIds contains duplicate id "${relatedId}".`,
                );
              }
              relatedIds.add(relatedId);
              relationships.push({ id, relatedId, location });
            });
          }
        }
      });
    });
  });

  relationships.forEach(({ relatedId, location }) => {
    if (!entryIds.has(relatedId)) {
      errors.push(
        `${location}: related id "${relatedId}" does not match an existing entry.`,
      );
    }
  });

  return { valid: errors.length === 0, errors };
}

const registryValidation = validateRegistry(KNOWLEDGE_DOMAINS);
if (!registryValidation.valid) {
  throw new Error(
    `SOC Recall registry validation failed:\n- ${registryValidation.errors.join("\n- ")}`,
  );
}

try {
  validateRequiredDom();
} catch (error) {
  console.error(error);
  const app = document.querySelector("#app");
  if (app) {
    app.textContent =
      "Błąd inicjalizacji aplikacji. Sprawdź konsolę przeglądarki.";
  }
  throw error;
}

const domains = KNOWLEDGE_DOMAINS.map((domain) => ({
  ...domain,
  id: domain.id.trim(),
  label: domain.label.trim(),
  sections: domain.data.map((section) => ({
    category: section.category.trim(),
    items: section.items.map((item) => ({
      ...item,
      id: item.id.trim(),
      name: item.name.trim(),
      desc: typeof item.desc === "string" ? item.desc.trim() : "",
      example: typeof item.example === "string" ? item.example.trim() : "",
    })),
  })),
}));

const allItems = domains.flatMap((domain) =>
  domain.sections.flatMap((section) =>
    section.items.map((item) => ({ domain, section, item })),
  ),
);

const entryByKey = new Map(
  allItems.map((entry) => [getEntryKey(entry.domain.id, entry.item), entry]),
);
const entryById = new Map(allItems.map((entry) => [entry.item.id, entry]));

let selectedDomainId = getStoredDomain();
let doneSet = loadProgress();
let tooltipInteractionMode = "keyboard";
let tooltipWheelListenerActive = false;
let lastProgressSerialized = JSON.stringify([...doneSet]);
let masonryCards = [];
let masonryResizeFrame = null;
let masonryLastWidth = 0;
let masonryLastColumnCount = 0;
let masonryResizeObserver = null;

function getEntryKey(domainId, item) {
  return `${domainId}:${item.id}`;
}

function getValidEntryKeys() {
  return new Set(
    allItems.map(({ domain, item }) => getEntryKey(domain.id, item)),
  );
}

function readStorage(key) {
  try {
    return { ok: true, value: window.localStorage.getItem(key) };
  } catch (error) {
    console.warn(`Nie można odczytać klucza localStorage „${key}”.`, error);
    return { ok: false, value: null };
  }
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch (error) {
    console.warn(`Nie można zapisać klucza localStorage „${key}”.`, error);
    return false;
  }
}

function getStoredDomain() {
  const result = readStorage(DOMAIN_STORAGE_KEY);
  if (result.ok && domains.some((domain) => domain.id === result.value))
    return result.value;
  return domains[0]?.id || "";
}

function loadProgress() {
  const progress = readStorage(STORAGE_KEY);
  if (!progress.ok || progress.value === null) return new Set();

  try {
    const stored = JSON.parse(progress.value);
    if (!Array.isArray(stored)) {
      console.warn(
        "Format postępów ma nieobsługiwany typ danych. Użyto pustego stanu.",
      );
      return new Set();
    }

    const validKeys = getValidEntryKeys();
    return new Set(
      stored.filter((key) => typeof key === "string" && validKeys.has(key)),
    );
  } catch (error) {
    console.warn(
      "Format postępów ma niepoprawny JSON. Użyto pustego stanu.",
      error,
    );
    return new Set();
  }
}

function saveProgress() {
  const serialized = JSON.stringify([...doneSet]);
  if (serialized === lastProgressSerialized) return;

  if (writeStorage(STORAGE_KEY, serialized)) {
    lastProgressSerialized = serialized;
  }
}

function getSelectedDomain() {
  return domains.find((domain) => domain.id === selectedDomainId) || domains[0];
}

function getTotalItems(domain) {
  return domain.sections.reduce(
    (total, section) => total + section.items.length,
    0,
  );
}

function getDoneItems(domain) {
  return domain.sections.reduce(
    (total, section) =>
      total +
      section.items.filter((item) => doneSet.has(getEntryKey(domain.id, item)))
        .length,
    0,
  );
}

function updateStats() {
  const domain = getSelectedDomain();
  elements.progress.textContent = domain
    ? `${getDoneItems(domain)} / ${getTotalItems(domain)}`
    : "0 / 0";
}

function calculateTooltipPosition(anchor) {
  if (!elements.tooltip || !anchor) return null;

  const tooltipRect = elements.tooltip.getBoundingClientRect();
  const anchorRect = anchor.getBoundingClientRect();
  const viewportPadding = 8;
  const gap = 10;
  let x = anchorRect.right + gap;
  if (x + tooltipRect.width > window.innerWidth - viewportPadding) {
    x = anchorRect.left - tooltipRect.width - gap;
  }
  let y = Math.max(
    viewportPadding,
    Math.min(
      anchorRect.top,
      window.innerHeight - tooltipRect.height - viewportPadding,
    ),
  );
  x = Math.max(
    viewportPadding,
    Math.min(x, window.innerWidth - tooltipRect.width - viewportPadding),
  );

  return { x: Math.round(x), y: Math.round(y) };
}

function applyTooltipPosition(anchor) {
  if (!elements.tooltip || !elements.tooltip.classList.contains("visible"))
    return;

  const position = calculateTooltipPosition(anchor);
  if (!position) return;

  elements.tooltip.style.transform = `translate3d(${position.x}px, ${position.y}px, 0)`;
}

function showTooltip(item, anchor) {
  if (!elements.tooltip) return;

  if (elements.tooltipTitle) elements.tooltipTitle.textContent = item.name;
  if (elements.tooltipDesc) {
    elements.tooltipDesc.textContent =
      item.desc || "Brak opisu — uzupełnij dane zagadnienia.";
  }

  if (elements.tooltipExample) {
    if (item.example) {
      elements.tooltipExample.hidden = false;
      elements.tooltipExample.textContent = `Przykład: ${item.example}`;
    } else {
      elements.tooltipExample.hidden = true;
      elements.tooltipExample.textContent = "";
    }
  }

  elements.tooltipRelatedList.replaceChildren();
  const relatedEntries = resolveRelatedEntries(item, entryById);
  elements.tooltipRelated.hidden = relatedEntries.length === 0;
  relatedEntries.forEach((entry) => {
    const listItem = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "tt-related-link";
    button.dataset.entryId = getEntryKey(entry.domain.id, entry.item);

    const name = document.createElement("span");
    name.className = "tt-related-name";
    name.textContent = entry.item.name;
    const context = document.createElement("span");
    context.className = "tt-related-context";
    context.textContent = `${entry.domain.label} · ${entry.section.category}`;

    button.append(name, context);
    listItem.appendChild(button);
    elements.tooltipRelatedList.appendChild(listItem);
  });

  elements.tooltip.classList.add("visible");
  elements.tooltip.setAttribute("aria-hidden", "false");
  applyTooltipPosition(anchor);
  syncTooltipWheelListener();
}

function handleTooltipWheel(event) {
  if (
    !elements.tooltip.classList.contains("visible") ||
    event.deltaY === 0
  ) {
    return;
  }

  const maxScrollTop = elements.tooltip.scrollHeight - elements.tooltip.clientHeight;
  if (maxScrollTop <= 0) {
    syncTooltipWheelListener();
    return;
  }

  const deltaY =
    event.deltaMode === WheelEvent.DOM_DELTA_LINE
      ? event.deltaY * 16
      : event.deltaMode === WheelEvent.DOM_DELTA_PAGE
        ? event.deltaY * elements.tooltip.clientHeight
        : event.deltaY;
  const nextScrollTop = Math.max(
    0,
    Math.min(maxScrollTop, elements.tooltip.scrollTop + deltaY),
  );

  if (nextScrollTop === elements.tooltip.scrollTop) return;

  elements.tooltip.scrollTop = nextScrollTop;
  event.preventDefault();
}

function syncTooltipWheelListener() {
  const tooltipCanScroll =
    elements.tooltip.classList.contains("visible") &&
    elements.tooltip.scrollHeight > elements.tooltip.clientHeight;

  if (tooltipCanScroll && !tooltipWheelListenerActive) {
    window.addEventListener("wheel", handleTooltipWheel, { passive: false });
    tooltipWheelListenerActive = true;
  } else if (!tooltipCanScroll && tooltipWheelListenerActive) {
    window.removeEventListener("wheel", handleTooltipWheel);
    tooltipWheelListenerActive = false;
  }
}

function hideTooltip() {
  if (!elements.tooltip) return;

  elements.tooltip.classList.remove("visible");
  elements.tooltip.setAttribute("aria-hidden", "true");
  syncTooltipWheelListener();
}

function matchesSearch(item, query) {
  if (!query) return true;
  return [item.name, item.desc, item.example, item.difficulty, ...(item.tags || [])].some(
    (value) => typeof value === "string" && value.toLowerCase().includes(query),
  );
}

function createItem(domain, item) {
  const key = getEntryKey(domain.id, item);
  const li = document.createElement("li");
  li.className = doneSet.has(key) ? "done" : "";
  li.dataset.entryId = key;

  const label = document.createElement("label");
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = doneSet.has(key);
  checkbox.setAttribute("aria-label", `Oznacz jako opanowane: ${item.name}`);

  const span = document.createElement("span");
  span.className = "label";
  span.textContent = item.name;

  label.append(checkbox, span);
  li.appendChild(label);

  const documentation = DOCUMENTATION_REGISTRY[key];
  if (documentation) {
    const infoButton = document.createElement("button");
    infoButton.type = "button";
    infoButton.className = "docs-info";
    infoButton.setAttribute("aria-label", `Otwórz dokumentację: ${item.name}`);
    infoButton.title = "Otwórz dokumentację";
    infoButton.textContent = "ⓘ";
    infoButton.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      openDocumentation(documentation, infoButton);
    });
    li.appendChild(infoButton);
  }

  checkbox.addEventListener("change", () => {
    if (checkbox.checked) {
      doneSet.add(key);
      li.classList.add("done");
    } else {
      doneSet.delete(key);
      li.classList.remove("done");
    }
    saveProgress();
    updateStats();
  });

  return li;
}

function getMasonryColumnCount() {
  if (window.innerWidth > 1100) return 4;
  if (window.innerWidth > 820) return 3;
  if (window.innerWidth > 640) return 2;
  return 1;
}

function arrangeMasonry(cards, force = false) {
  if (!force && masonryCards === cards) return;

  masonryCards = cards;
  elements.app.replaceChildren();

  if (cards.length === 0) {
    masonryLastWidth = 0;
    masonryLastColumnCount = 0;
    return;
  }

  const columnCount = getMasonryColumnCount();
  const gap = window.innerWidth <= 640 ? 10 : 14;
  const appWidth = elements.app.clientWidth;
  const columnWidth = Math.max(1, (appWidth - gap * (columnCount - 1)) / columnCount);

  const fragment = document.createDocumentFragment();
  const columns = [];

  for (let index = 0; index < columnCount; index += 1) {
    const column = document.createElement("div");
    column.className = "masonry-column";
    column.setAttribute("role", "presentation");
    columns.push(column);
    fragment.appendChild(column);
  }

  elements.app.appendChild(fragment);

  const measurement = document.createElement("div");
  measurement.className = "masonry-measurement";
  measurement.style.width = `${columnWidth}px`;
  const cardFragment = document.createDocumentFragment();
  cards.forEach((card) => {
    card.style.width = `${columnWidth}px`;
    cardFragment.appendChild(card);
  });
  measurement.appendChild(cardFragment);
  elements.app.appendChild(measurement);

  const cardHeights = cards.map((card) => card.offsetHeight);
  measurement.remove();

  const columnHeights = columns.map(() => 0);
  cards.forEach((card, index) => {
    let shortestIndex = 0;
    for (let columnIndex = 1; columnIndex < columnCount; columnIndex += 1) {
      if (columnHeights[columnIndex] < columnHeights[shortestIndex]) {
        shortestIndex = columnIndex;
      }
    }
    columns[shortestIndex].appendChild(card);
    columnHeights[shortestIndex] += cardHeights[index] + gap;
  });

  masonryLastWidth = Math.round(appWidth);
  masonryLastColumnCount = columnCount;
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

function renderDomain(filter = "") {
  hideTooltip();
  const domain = getSelectedDomain();
  if (!domain) return;

  elements.app.replaceChildren();
  const query = filter.trim().toLowerCase();
  let resultCount = 0;
  const cards = [];

  domain.sections.forEach((section) => {
    const filteredItems = section.items.filter((item) =>
      matchesSearch(item, query),
    );
    if (filteredItems.length === 0) return;

    resultCount += filteredItems.length;
    const card = document.createElement("section");
    card.className = "card";

    const heading = document.createElement("h2");
    heading.textContent = section.category;

    const list = document.createElement("ul");
    filteredItems.forEach((item) => list.appendChild(createItem(domain, item)));

    card.append(heading, list);
    cards.push(card);
  });

  if (resultCount === 0) {
    masonryCards = [];
    elements.app.appendChild(createEmptyState(filter.trim()));
  } else {
    arrangeMasonry(cards, true);
  }
}

function renderGlobalSearch(queryText) {
  hideTooltip();
  const query = queryText.trim().toLowerCase();
  elements.app.replaceChildren();
  if (!query) {
    selectDomain(selectedDomainId);
    return;
  }

  let resultCount = 0;
  const cards = [];
  allItems.forEach(({ domain, section, item }) => {
    if (!matchesSearch(item, query)) return;
    resultCount += 1;

    const card = document.createElement("section");
    card.className = "card search-result";

    const domainLabel = document.createElement("span");
    domainLabel.className = "domain-label";
    domainLabel.textContent = domain.label;

    const heading = document.createElement("h2");
    heading.textContent = item.name;

    const category = document.createElement("p");
    category.className = "result-category";
    category.textContent = section.category;

    card.tabIndex = 0;
    card.dataset.entryId = getEntryKey(domain.id, item);
    card.setAttribute("role", "button");
    card.setAttribute(
      "aria-label",
      `Pokaż pojęcie ${item.name} w domenie ${domain.label}`,
    );

    const navigateToEntry = () => {
      selectDomain(domain.id);
      elements.search.value = "";

      const entryKey = getEntryKey(domain.id, item);
      window.requestAnimationFrame(() => {
        const entryElement = elements.app.querySelector(
          `li[data-entry-id="${CSS.escape(entryKey)}"] input[type="checkbox"]`,
        );
        entryElement?.focus();
      });
    };

    card.addEventListener("click", navigateToEntry);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        navigateToEntry();
      }
    });

    card.append(domainLabel, heading, category);
    cards.push(card);
  });

  if (resultCount === 0) {
    masonryCards = [];
    elements.app.appendChild(createEmptyState(queryText.trim()));
  } else {
    arrangeMasonry(cards, true);
  }
}

function renderDomainNavigation() {
  elements.domainNav.replaceChildren();
  domains.forEach((domain) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "domain-button";
    button.textContent = domain.label;
    button.dataset.domainId = domain.id;
    button.setAttribute("aria-pressed", String(domain.id === selectedDomainId));
    if (domain.id === selectedDomainId) {
      button.classList.add("active");
    }

    button.addEventListener("click", () => {
      selectDomain(domain.id);
    });

    elements.domainNav.appendChild(button);
  });
}

function selectDomain(domainId) {
  if (!domains.some((domain) => domain.id === domainId)) return;

  if (selectedDomainId !== domainId) {
    selectedDomainId = domainId;
    writeStorage(DOMAIN_STORAGE_KEY, domainId);
  }

  renderDomain();
  updateStats();
  renderDomainNavigation();
}

elements.search.addEventListener("input", (event) => {
  const query = event.target.value.trim().toLowerCase();
  if (query === "") {
    selectDomain(selectedDomainId);
  } else {
    renderGlobalSearch(query);
  }
});

const ENTRY_SELECTOR = "li[data-entry-id], .search-result[data-entry-id]";

function getEntryFromTarget(target) {
  if (!(target instanceof Element)) return null;

  const entryElement = target.closest(ENTRY_SELECTOR);
  if (!entryElement) return null;

  const entry = entryByKey.get(entryElement.dataset.entryId);
  return entry ? { ...entry, entryElement } : null;
}

window.addEventListener("scroll", hideTooltip, { passive: true });
window.addEventListener("resize", hideTooltip);

elements.domainNav.addEventListener(
  "wheel",
  (event) => {
    if (
      event.deltaY === 0 ||
      event.deltaX !== 0 ||
      elements.domainNav.scrollWidth <= elements.domainNav.clientWidth
    ) {
      return;
    }

    event.preventDefault();
    elements.domainNav.scrollLeft += event.deltaY;
  },
  { passive: false },
);

elements.tooltip.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  const button = event.target.closest("button[data-entry-id]");
  if (!button) return;

  const entry = entryByKey.get(button.dataset.entryId);
  if (!entry) return;

  selectDomain(entry.domain.id);
  elements.search.value = "";
  const entryKey = getEntryKey(entry.domain.id, entry.item);
  window.requestAnimationFrame(() => {
    const entryElement = elements.app.querySelector(
      `li[data-entry-id="${CSS.escape(entryKey)}"] input[type="checkbox"]`,
    );
    entryElement?.focus();
  });
});

elements.tooltip.addEventListener("mouseleave", hideTooltip);
elements.tooltip.addEventListener("focusout", (event) => {
  if (
    event.relatedTarget instanceof Node &&
    elements.tooltip.contains(event.relatedTarget)
  ) {
    return;
  }
  hideTooltip();
});

function scheduleMasonryResize() {
  if (masonryResizeFrame !== null) {
    window.cancelAnimationFrame(masonryResizeFrame);
  }
  masonryResizeFrame = window.requestAnimationFrame(() => {
    masonryResizeFrame = null;
    if (masonryCards.length === 0) return;

    const nextWidth = Math.round(elements.app.clientWidth);
    const nextColumnCount = getMasonryColumnCount();
    if (
      nextWidth === masonryLastWidth &&
      nextColumnCount === masonryLastColumnCount
    ) {
      return;
    }

    arrangeMasonry(masonryCards, true);
  });
}

window.addEventListener("resize", scheduleMasonryResize);

if (typeof ResizeObserver === "function") {
  masonryResizeObserver = new ResizeObserver((entries) => {
    if (
      entries.some(
        (entry) =>
          Math.round(entry.contentRect.width) !== masonryLastWidth,
      )
    ) {
      scheduleMasonryResize();
    }
  });
  masonryResizeObserver.observe(elements.app);
}

selectDomain(selectedDomainId);

elements.app.addEventListener("pointerdown", (event) => {
  tooltipInteractionMode = event.pointerType === "touch" ? "touch" : "mouse";
});

elements.app.addEventListener("mouseover", (event) => {
  tooltipInteractionMode = "mouse";
  const entry = getEntryFromTarget(event.target);
  if (entry) showTooltip(entry.item, entry.entryElement);
});

elements.app.addEventListener("mouseout", (event) => {
  if (
    !(event.target instanceof Element) ||
    !(event.relatedTarget instanceof Node)
  ) {
    hideTooltip();
    return;
  }

  const fromElement = event.target.closest(ENTRY_SELECTOR);
  const toElement =
    event.relatedTarget instanceof Element
      ? event.relatedTarget.closest(ENTRY_SELECTOR)
      : null;
  if (elements.tooltip.contains(event.relatedTarget)) return;
  if (fromElement !== toElement) hideTooltip();
});

elements.app.addEventListener("focusin", (event) => {
  if (tooltipInteractionMode === "mouse") return;

  const entry = getEntryFromTarget(event.target);
  if (entry) showTooltip(entry.item, entry.entryElement);
});

elements.app.addEventListener("focusout", (event) => {
  if (tooltipInteractionMode === "mouse") return;

  if (!(event.relatedTarget instanceof Element)) {
    hideTooltip();
    return;
  }

  if (elements.tooltip.contains(event.relatedTarget)) return;

  const fromElement = event.target.closest(ENTRY_SELECTOR);
  const toElement = event.relatedTarget.closest(ENTRY_SELECTOR);
  if (fromElement !== toElement) hideTooltip();
});

elements.app.addEventListener("click", (event) => {
  tooltipInteractionMode = event.pointerType === "touch" ? "touch" : "mouse";

  const entry = getEntryFromTarget(event.target);
  if (!entry) return;

  if (
    tooltipInteractionMode !== "mouse" &&
    entry.entryElement.matches("li[data-entry-id]") &&
    event.target !== entry.entryElement.querySelector("input[type='checkbox']")
  ) {
    showTooltip(entry.item, entry.entryElement);
  }
});

elements.app.addEventListener("keydown", (event) => {
  tooltipInteractionMode = "keyboard";
  if (event.target instanceof HTMLInputElement) return;

  const entry = getEntryFromTarget(event.target);
  if (
    entry &&
    entry.entryElement.matches("li[data-entry-id]") &&
    (event.key === "Enter" || event.key === " ")
  ) {
    event.preventDefault();
    showTooltip(entry.item, entry.entryElement);
  }
});
