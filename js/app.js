import { KNOWLEDGE_DOMAINS } from "./domain-registry.js";

const LEGACY_STORAGE_KEY = "sec_matrix_done_v1";
const STORAGE_KEY = "soc_recall_progress_v2";
const MIGRATION_KEY = "soc_recall_progress_migrated_v2";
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
  modal: document.querySelector("#detailModal"),
  modalTitle: document.querySelector("#modalTitle"),
  modalDomain: document.querySelector("#modalDomain"),
  modalDesc: document.querySelector("#modalDesc"),
  modalExample: document.querySelector("#modalExample"),
};

const domains = KNOWLEDGE_DOMAINS.filter(
  (domain) => domain && typeof domain.id === "string" && Array.isArray(domain.data),
).map((domain) => ({
  ...domain,
  sections: getValidSections(domain.id, domain.data),
}));

validateEntryIds(domains);

let selectedDomainId = getStoredDomain();
let doneSet = loadProgress();
let modalTrigger = null;

function getValidSections(domainId, data) {
  return data
    .filter((section) => section && typeof section.category === "string")
    .map((section) => ({
      category: section.category,
      items: Array.isArray(section.items)
        ? section.items
            .filter((item) => item && typeof item.name === "string" && item.name.trim())
            .map((item) => ({ ...item }))
        : [],
    }));
}

function slugify(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "entry";
}

function getEntryKey(domainId, item) {
  return `${domainId}:${item.id}`;
}

function getAllItems() {
  return domains.flatMap((domain) =>
    domain.sections.flatMap((section) =>
      section.items.map((item) => ({ domain, section, item })),
    ),
  );
}

function getStoredDomain() {
  try {
    const storedId = localStorage.getItem(DOMAIN_STORAGE_KEY);
    if (domains.some((domain) => domain.id === storedId)) return storedId;
  } catch (error) {
    console.warn("Nie można odczytać wybranej domeny.", error);
  }
  return domains[0]?.id || "";
}

function loadProgress() {
  let newRaw;
  try {
    newRaw = localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    console.warn("Nie można odczytać postępów z localStorage. Aplikacja działa bez zapisania stanu.", error);
    return new Set();
  }

  if (newRaw !== null) {
    try {
      const stored = JSON.parse(newRaw);
      if (!Array.isArray(stored)) {
        console.warn("Nowy format postępów ma nieobsługiwany typ danych. Użyto pustego stanu.");
        return new Set();
      }

      const validKeys = new Set(getAllItems().map(({ domain, item }) => getEntryKey(domain.id, item)));
      return new Set(stored.filter((key) => typeof key === "string" && validKeys.has(key)));
    } catch (error) {
      console.warn("Nie można odczytać nowego formatu postępów. Dane mają niepoprawny JSON.", error);
      return new Set();
    }
  }

  try {
    if (localStorage.getItem(MIGRATION_KEY) === "completed") {
      return new Set();
    }
  } catch (error) {
    console.warn("Nie można odczytać markera migracji postępów.", error);
  }

  return migrateLegacyProgress();
}

function migrateLegacyProgress() {
  let legacy;
  try {
    const legacyRaw = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (legacyRaw === null) legacy = [];
    else legacy = JSON.parse(legacyRaw);
  } catch (error) {
    console.warn("Nie można odczytać starego stanu postępów. Migracja zostanie pominięta.", error);
    return new Set();
  }

  if (!Array.isArray(legacy)) {
    console.warn("Stary format postępów jest niepoprawny. Migracja zostanie pominięta.");
    legacy = [];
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

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...migrated]));
    localStorage.setItem(MIGRATION_KEY, "completed");
  } catch (error) {
    console.warn("Nie udało się zapisać zmigrowanego postępu. Stary zapis nie został usunięty.", error);
  }

  return migrated;
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...doneSet]));
  } catch (error) {
    console.warn("Nie można zapisać postępów.", error);
  }
}

function getSelectedDomain() {
  return domains.find((domain) => domain.id === selectedDomainId) || domains[0];
}

function getTotalItems(domain) {
  return domain.sections.reduce((total, section) => total + section.items.length, 0);
}

function getDoneItems(domain) {
  return domain.sections.reduce((total, section) => total + section.items.filter(
    (item) => doneSet.has(getEntryKey(domain.id, item)),
  ).length, 0);
}

function updateStats() {
  const domain = getSelectedDomain();
  if (!domain) {
    elements.progress.textContent = "0 / 0";
    return;
  }
  elements.progress.textContent = `${getDoneItems(domain)} / ${getTotalItems(domain)}`;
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

function openModal(domain, item, trigger = document.activeElement) {
  hideTooltip();
  modalTrigger = trigger instanceof HTMLElement ? trigger : null;
  elements.modalTitle.textContent = item.name;
  elements.modalDomain.textContent = domain.label;
  elements.modalDesc.textContent = item.desc?.trim() || "Brak opisu — uzupełnij dane zagadnienia.";

  if (typeof item.example === "string" && item.example.trim()) {
    elements.modalExample.hidden = false;
    elements.modalExample.textContent = item.example;
  } else {
    elements.modalExample.hidden = true;
    elements.modalExample.textContent = "";
  }

  if (typeof elements.modal.showModal === "function") {
    if (!elements.modal.open) elements.modal.showModal();
  } else {
    elements.modal.setAttribute("open", "");
  }
  elements.modal.querySelector(".modal-close")?.focus();
}

function closeModal() {
  if (typeof elements.modal.close === "function") {
    elements.modal.close();
  } else {
    elements.modal.removeAttribute("open");
  }
  modalTrigger?.focus();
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
  li.addEventListener("mousemove", (event) => moveTooltip(event.clientX, event.clientY));
  li.addEventListener("mouseleave", hideTooltip);
  li.addEventListener("focusin", () => showTooltip(item, li));
  li.addEventListener("focusout", hideTooltip);
  li.addEventListener("click", (event) => {
    if (event.target !== checkbox) openModal(domain, item, li);
  });
  li.addEventListener("keydown", (event) => {
    if (event.target === checkbox) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openModal(domain, item, li);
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
  const query = queryText.trim().toLowerCase();
  elements.app.replaceChildren();
  if (!query) {
    renderDomain();
    return;
  }

  let resultCount = 0;
  getAllItems().forEach(({ domain, section, item }) => {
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
    button.textContent = "Otwórz pojęcie";
    button.addEventListener("click", () => {
      selectDomain(domain.id);
      elements.search.value = "";
      renderDomain();
      openModal(domain, item);
      requestAnimationFrame(() => {
        document.querySelector(`[data-entry-id="${CSS.escape(getEntryKey(domain.id, item))}"]`)?.scrollIntoView({ block: "center" });
      });
    });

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
    if (domain.id === selectedDomainId) button.classList.add("active");
    button.addEventListener("click", () => {
      selectDomain(domain.id);
      elements.search.value = "";
      renderDomain();
    });
    elements.domainNav.appendChild(button);
  });
}

function selectDomain(domainId) {
  if (!domains.some((domain) => domain.id === domainId)) return;
  selectedDomainId = domainId;
  try {
    localStorage.setItem(DOMAIN_STORAGE_KEY, domainId);
  } catch (error) {
    console.warn("Nie można zapisać wybranej domeny.", error);
  }
  renderDomainNavigation();
  updateStats();
}

elements.search.addEventListener("input", (event) => renderGlobalSearch(event.target.value));
elements.modal.querySelector(".modal-close").addEventListener("click", closeModal);
elements.modal.addEventListener("click", (event) => {
  if (event.target === elements.modal) closeModal();
});
elements.modal.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeModal();
});
window.addEventListener("scroll", hideTooltip, { passive: true });
window.addEventListener("resize", hideTooltip);

renderDomainNavigation();
renderDomain();

function validateEntryIds(domainList) {
  const qualifiedIds = new Map();

  domainList.forEach((domain) => {
    const domainIds = new Set();
    domain.sections.forEach((section) => {
      section.items.forEach((item) => {
        if (typeof item.id !== "string" || item.id.trim() === "") {
          console.error(`Niepoprawny identyfikator wpisu: domena "${domain.id}", pojęcie "${item.name}" — brak jawnego ID.`);
          return;
        }

        const id = item.id.trim();
        if (domainIds.has(id)) {
          console.error(`Zduplikowany ID „${id}” w domenie „${domain.id}” — pojęcie „${item.name}”.`);
        }
        domainIds.add(id);

        const qualifiedId = `${domain.id}:${id}`;
        if (qualifiedIds.has(qualifiedId)) {
          console.error(`Zduplikowany pełny ID „${qualifiedId}” — pojęcie „${item.name}”.`);
        }
        qualifiedIds.set(qualifiedId, item.name);
      });
    });
  });
}
