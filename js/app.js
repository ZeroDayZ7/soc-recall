import { KNOWLEDGE_DOMAINS } from "./domain-registry.js";

const LEGACY_STORAGE_KEY = "sec_matrix_done_v1";
const STORAGE_KEY = "soc_recall_progress_v2";
const MIGRATION_KEY = "soc_recall_progress_migrated_v2";
const DOMAIN_STORAGE_KEY = "soc_recall_selected_domain_v1";
const MIGRATION_COMPLETED = "completed";
const MIGRATION_SKIPPED = "skipped";
const MIGRATION_FAILED = "failed";

const elements = {
  app: document.querySelector("#app"),
  search: document.querySelector("#searchInput"),
  progress: document.querySelector("#progressText"),
  domainNav: document.querySelector("#domainNav"),
  tooltip: document.querySelector("#tooltip"),
  tooltipTitle: document.querySelector("#ttTitle"),
  tooltipDesc: document.querySelector("#ttDesc"),
  tooltipExample: document.querySelector("#ttExample"),
  modal: document.querySelector("#detailModal"),
  modalTitle: document.querySelector("#modalTitle"),
  modalDomain: document.querySelector("#modalDomain"),
  modalDesc: document.querySelector("#modalDesc"),
  modalExample: document.querySelector("#modalExample"),
  modalClose: document.querySelector("#detailModal .modal-close"),
};

function validateRequiredDom() {
  const required = [
    ["app", "#app"],
    ["search", "#searchInput"],
    ["progress", "#progressText"],
    ["domainNav", "#domainNav"],
    ["modal", "#detailModal"],
    ["modalTitle", "#modalTitle"],
    ["modalDomain", "#modalDomain"],
    ["modalDesc", "#modalDesc"],
    ["modalExample", "#modalExample"],
    ["modalClose", "#detailModal .modal-close"],
    ["tooltip", "#tooltip"],
    ["tooltipTitle", "#ttTitle"],
    ["tooltipDesc", "#ttDesc"],
    ["tooltipExample", "#ttExample"],
  ];
  const missing = required.filter(([name]) => !elements[name]).map(([, selector]) => selector);
  if (missing.length > 0) {
    throw new Error(`SOC Recall: missing required DOM element(s): ${missing.join(", ")}`);
  }
}

function validateRegistry(registry) {
  const errors = [];
  const domainIds = new Set();
  const qualifiedIds = new Map();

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
    const domainLabel = typeof domain.label === "string" ? domain.label.trim() : "";

    if (!domainId) {
      errors.push(`Domain at index ${domainIndex}: explicit, non-empty id is required.`);
    } else if (!/^[a-z0-9][a-z0-9_-]*$/i.test(domainId)) {
      errors.push(`Domain "${domainId}" at index ${domainIndex}: invalid domain id; use letters, digits, hyphens or underscores.`);
    } else if (domainIds.has(domainId)) {
      errors.push(`Domain id "${domainId}" is duplicated.`);
    } else {
      domainIds.add(domainId);
    }

    if (!domainLabel) {
      errors.push(`Domain "${domainId || `[index ${domainIndex}]`}": label must be a non-empty string.`);
    }
    if (!Array.isArray(domain.data)) {
      errors.push(`Domain "${domainId || `[index ${domainIndex}]`}": data must be an array.`);
      return;
    }

    const domainEntryIds = new Set();
    domain.data.forEach((section, sectionIndex) => {
      const sectionName = section && typeof section.category === "string" && section.category.trim()
        ? section.category.trim()
        : `[section index ${sectionIndex}]`;

      if (!section || typeof section !== "object") {
        errors.push(`Domain "${domainId}" section ${sectionIndex}: section is not an object.`);
        return;
      }
      if (typeof section.category !== "string" || !section.category.trim()) {
        errors.push(`Domain "${domainId}" section ${sectionIndex}: category must be a non-empty string.`);
      }
      if (!Array.isArray(section.items)) {
        errors.push(`Domain "${domainId}", section "${sectionName}": items must be an array.`);
        return;
      }

      section.items.forEach((item, itemIndex) => {
        const entryName = item && typeof item.name === "string" && item.name.trim()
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
          errors.push(`${location}: id must be a non-empty string without surrounding whitespace.`);
        } else if (!/^[a-z0-9][a-z0-9._:-]*$/i.test(id)) {
          errors.push(`${location}: id "${id}" contains unsupported characters; use letters, digits, dots, colons, underscores or hyphens.`);
        } else {
          if (domainEntryIds.has(id)) {
            errors.push(`${location}: duplicate id "${id}" within domain "${domainId}".`);
          }
          domainEntryIds.add(id);

          const qualifiedId = `${domainId}:${id}`;
          if (qualifiedIds.has(qualifiedId)) {
            errors.push(`${location}: duplicate fully qualified id "${qualifiedId}" (already used by "${qualifiedIds.get(qualifiedId)}").`);
          } else {
            qualifiedIds.set(qualifiedId, location);
          }
        }

        if (item.desc !== undefined && typeof item.desc !== "string") {
          errors.push(`${location}: optional desc must be a string.`);
        }
        if (item.example !== undefined && typeof item.example !== "string") {
          errors.push(`${location}: optional example must be a string.`);
        }
      });
    });
  });

  return { valid: errors.length === 0, errors };
}

const registryValidation = validateRegistry(KNOWLEDGE_DOMAINS);
if (!registryValidation.valid) {
  throw new Error(`SOC Recall registry validation failed:\n- ${registryValidation.errors.join("\n- ")}`);
}

try {
  validateRequiredDom();
} catch (error) {
  console.error(error);
  const app = document.querySelector("#app");
  if (app) {
    app.textContent = "Błąd inicjalizacji aplikacji. Sprawdź konsolę przeglądarki.";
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

let selectedDomainId = getStoredDomain();
let doneSet = loadProgress();
let modalTrigger = null;
let tooltipRect = null;
let lastProgressSerialized = JSON.stringify([...doneSet]);

function getEntryKey(domainId, item) {
  return `${domainId}:${item.id}`;
}

function getValidEntryKeys() {
  return new Set(allItems.map(({ domain, item }) => getEntryKey(domain.id, item)));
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

function markMigrationStatus(status) {
  if (!writeStorage(MIGRATION_KEY, status)) {
    console.warn("Nie udało się zapisać statusu migracji postępów.");
  }
}

function getStoredDomain() {
  const result = readStorage(DOMAIN_STORAGE_KEY);
  if (result.ok && domains.some((domain) => domain.id === result.value)) return result.value;
  return domains[0]?.id || "";
}

function loadProgress() {
  const newProgress = readStorage(STORAGE_KEY);
  if (!newProgress.ok) return new Set();

  if (newProgress.value !== null) {
    try {
      const stored = JSON.parse(newProgress.value);
      if (!Array.isArray(stored)) {
        console.warn("Nowy format postępów ma nieobsługiwany typ danych. Użyto pustego stanu.");
        return new Set();
      }

      const validKeys = getValidEntryKeys();
      return new Set(stored.filter((key) => typeof key === "string" && validKeys.has(key)));
    } catch (error) {
      console.warn("Nowy format postępów ma niepoprawny JSON. Użyto pustego stanu.", error);
      return new Set();
    }
  }

  const migrationMarker = readStorage(MIGRATION_KEY);
  if (migrationMarker.ok &&
      [MIGRATION_COMPLETED, MIGRATION_SKIPPED, MIGRATION_FAILED].includes(migrationMarker.value)) {
    return new Set();
  }

  return migrateLegacyProgress();
}

function migrateLegacyProgress() {
  const legacyResult = readStorage(LEGACY_STORAGE_KEY);
  if (!legacyResult.ok) return new Set();
  if (legacyResult.value === null) {
    markMigrationStatus(MIGRATION_SKIPPED);
    return new Set();
  }

  let legacy;
  try {
    legacy = JSON.parse(legacyResult.value);
  } catch (error) {
    console.warn("Stare dane postępów mają niepoprawny JSON. Migracja zostanie pominięta.", error);
    markMigrationStatus(MIGRATION_SKIPPED);
    return new Set();
  }

  if (!Array.isArray(legacy)) {
    console.warn("Stary format postępów jest niepoprawny. Migracja zostanie pominięta.");
    markMigrationStatus(MIGRATION_SKIPPED);
    return new Set();
  }

  const security = domains.find((domain) => domain.id === "security");
  const migrated = new Set();

  if (security) {
    const entriesByName = new Map();
    security.sections.forEach((section) => {
      section.items.forEach((item) => {
        if (!entriesByName.has(item.name)) entriesByName.set(item.name, []);
        entriesByName.get(item.name).push(item);
      });
    });

    legacy.forEach((name) => {
      if (typeof name !== "string") return;
      const matches = entriesByName.get(name);
      if (matches?.length === 1) {
        migrated.add(getEntryKey("security", matches[0]));
      }
    });
  }

  if (!writeStorage(STORAGE_KEY, JSON.stringify([...migrated]))) {
    markMigrationStatus(MIGRATION_FAILED);
    console.warn("Migracja została zatrzymana, ponieważ nie udało się zapisać nowego stanu postępów.");
    return new Set();
  }

  markMigrationStatus(MIGRATION_COMPLETED);
  return migrated;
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
  return domain.sections.reduce((total, section) => total + section.items.length, 0);
}

function getDoneItems(domain) {
  return domain.sections.reduce((total, section) =>
    total + section.items.filter((item) =>
      doneSet.has(getEntryKey(domain.id, item)),
    ).length, 0);
}

function updateStats() {
  const domain = getSelectedDomain();
  elements.progress.textContent = domain
    ? `${getDoneItems(domain)} / ${getTotalItems(domain)}`
    : "0 / 0";
}

function showTooltip(item, anchor, event) {
  if (!elements.tooltip) return;

  if (elements.tooltipTitle) elements.tooltipTitle.textContent = item.name;
  if (elements.tooltipDesc) {
    elements.tooltipDesc.textContent = item.desc || "Brak opisu — uzupełnij dane zagadnienia.";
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

  elements.tooltip.classList.add("visible");
  elements.tooltip.setAttribute("aria-hidden", "false");
  tooltipRect = elements.tooltip.getBoundingClientRect();

  if (event?.clientX >= 0 && event?.clientY >= 0) {
    moveTooltip(event.clientX, event.clientY);
  } else {
    const rect = anchor.getBoundingClientRect();
    moveTooltip(rect.left + rect.width / 2, rect.bottom);
  }
}

function moveTooltip(clientX, clientY) {
  if (!elements.tooltip || !elements.tooltip.classList.contains("visible") || !tooltipRect) return;

  const viewportPadding = 8;
  const pointerOffset = 14;
  let x = clientX + pointerOffset;
  let y = clientY + pointerOffset;

  if (x + tooltipRect.width > window.innerWidth - viewportPadding) {
    x = clientX - tooltipRect.width - pointerOffset;
  }
  if (y + tooltipRect.height > window.innerHeight - viewportPadding) {
    y = clientY - tooltipRect.height - pointerOffset;
  }

  elements.tooltip.style.left = `${Math.max(viewportPadding, Math.min(x, window.innerWidth - tooltipRect.width - viewportPadding))}px`;
  elements.tooltip.style.top = `${Math.max(viewportPadding, Math.min(y, window.innerHeight - tooltipRect.height - viewportPadding))}px`;
}

function hideTooltip() {
  if (!elements.tooltip) return;
  elements.tooltip.classList.remove("visible");
  elements.tooltip.setAttribute("aria-hidden", "true");
  tooltipRect = null;
}

function matchesSearch(item, query) {
  if (!query) return true;
  return [item.name, item.desc, item.example]
    .some((value) => typeof value === "string" && value.toLowerCase().includes(query));
}

function getFallbackFocusTarget() {
  if (elements.search?.isConnected) return elements.search;
  const activeDomainButton = elements.domainNav?.querySelector(".domain-button.active");
  if (activeDomainButton?.isConnected) return activeDomainButton;
  return elements.modalClose?.isConnected ? elements.modalClose : null;
}

function findEntryElement(domain, item) {
  const key = getEntryKey(domain.id, item);
  return [...elements.app.querySelectorAll("li[data-entry-id]")]
    .find((element) => element.dataset.entryId === key) || null;
}

function closeModal() {
  if (typeof elements.modal.close === "function") {
    if (elements.modal.open) elements.modal.close();
  } else {
    elements.modal.removeAttribute("open");
  }

  const target = modalTrigger?.isConnected ? modalTrigger : getFallbackFocusTarget();
  target?.focus();
  modalTrigger = null;
}

function createItem(domain, item) {
  const key = getEntryKey(domain.id, item);
  const li = document.createElement("li");
  li.className = doneSet.has(key) ? "done" : "";
  li.tabIndex = 0;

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

  li.addEventListener("mouseenter", (event) => showTooltip(item, li, event));
  li.addEventListener("mousemove", (event) => {
    if (elements.tooltip?.classList.contains("visible")) {
      moveTooltip(event.clientX, event.clientY);
    }
  });
  li.addEventListener("mouseleave", hideTooltip);
  li.addEventListener("focusin", () => showTooltip(item, li));
  li.addEventListener("focusout", hideTooltip);
  li.addEventListener("click", (event) => {
    if (event.target !== checkbox && !label.contains(event.target)) {
      showTooltip(item, li, event);
    }
  });
  li.addEventListener("keydown", (event) => {
    if (event.target === checkbox) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      showTooltip(item, li);
    }
  });

  li.dataset.entryId = key;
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

function renderDomain(filter = "") {
  hideTooltip();
  const domain = getSelectedDomain();
  if (!domain) return;

  elements.app.replaceChildren();
  const query = filter.trim().toLowerCase();
  let resultCount = 0;

  domain.sections.forEach((section) => {
    const filteredItems = section.items.filter((item) => matchesSearch(item, query));
    if (filteredItems.length === 0) return;

    resultCount += filteredItems.length;
    const card = document.createElement("section");
    card.className = "card";

    const heading = document.createElement("h2");
    heading.textContent = section.category;

    const list = document.createElement("ul");
    filteredItems.forEach((item) => list.appendChild(createItem(domain, item)));

    card.append(heading, list);
    elements.app.appendChild(card);
  });

  if (resultCount === 0) elements.app.appendChild(createEmptyState(filter.trim()));
  updateStats();
}

function renderGlobalSearch(queryText) {
  hideTooltip();
  const query = queryText.trim().toLowerCase();
  elements.app.replaceChildren();
  if (!query) {
    renderDomain();
    return;
  }

  let resultCount = 0;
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

    const button = document.createElement("button");
    button.type = "button";
    button.className = "result-open";
    button.textContent = "Pokaż pojęcie";
    button.addEventListener("mouseenter", (event) => showTooltip(item, card, event));
    button.addEventListener("mousemove", (event) => {
      if (elements.tooltip?.classList.contains("visible")) {
        moveTooltip(event.clientX, event.clientY);
      }
    });
    button.addEventListener("focus", () => showTooltip(item, card));
    button.addEventListener("blur", hideTooltip);
    button.addEventListener("click", () => {
      selectDomain(domain.id);
      elements.search.value = "";
      renderDomain();
      findEntryElement(domain, item)?.scrollIntoView({ block: "center" });
    });

    card.addEventListener("mouseenter", (event) => showTooltip(item, card, event));
    card.addEventListener("mousemove", (event) => {
      if (elements.tooltip?.classList.contains("visible")) {
        moveTooltip(event.clientX, event.clientY);
      }
    });
    card.addEventListener("mouseleave", hideTooltip);
    card.addEventListener("focusin", () => showTooltip(item, card));
    card.addEventListener("focusout", hideTooltip);

    card.append(domainLabel, heading, category, button);
    elements.app.appendChild(card);
  });

  if (resultCount === 0) elements.app.appendChild(createEmptyState(queryText.trim()));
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
      renderDomain();
    });

    elements.domainNav.appendChild(button);
  });
}

function selectDomain(domainId) {
  if (selectedDomainId === domainId) return;
  selectedDomainId = domainId;
  writeStorage(DOMAIN_STORAGE_KEY, domainId);
  renderDomain();
  updateStats();
  renderDomainNavigation();
}

elements.search.addEventListener("input", (event) => {
  const query = event.target.value.trim().toLowerCase();
  if (query === "") {
    renderDomain();
  } else {
    renderGlobalSearch(query);
  }
});

renderDomainNavigation();
renderDomain();
