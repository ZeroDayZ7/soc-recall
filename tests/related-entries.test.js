import assert from "node:assert/strict";
import test from "node:test";
import { KNOWLEDGE_DOMAINS } from "../js/domain-registry.js";
import { resolveRelatedEntries } from "../js/related-entries.js";

const entries = KNOWLEDGE_DOMAINS.flatMap((domain) =>
  domain.data.flatMap((section) =>
    section.items.map((item) => ({ domain, section, item })),
  ),
);
const entryById = new Map(entries.map((entry) => [entry.item.id, entry]));

test("domain registry keeps stable IDs and exposes the updated label", () => {
  const domainIds = new Set();

  for (const domain of KNOWLEDGE_DOMAINS) {
    assert.ok(domain.id.trim());
    assert.ok(domain.label.trim());
    assert.ok(Array.isArray(domain.data));
    assert.ok(!domainIds.has(domain.id), `duplicate domain ID: ${domain.id}`);
    domainIds.add(domain.id);
  }

  const architectureDomain = KNOWLEDGE_DOMAINS.find(
    (domain) => domain.id === "design-patterns",
  );
  assert.equal(architectureDomain?.label, "Software Architecture & Design");
});

test("all knowledge entry IDs are globally unique", () => {
  assert.equal(entryById.size, entries.length);
  for (const { item } of entries) {
    assert.match(item.id, /^[a-z0-9][a-z0-9._:-]*$/i);
  }
});

test("related IDs exist and contain no self or duplicate references", () => {
  for (const { domain, item } of entries) {
    if (item.relatedIds === undefined) continue;

    assert.ok(Array.isArray(item.relatedIds), `${domain.id}:${item.id}`);
    assert.equal(
      new Set(item.relatedIds).size,
      item.relatedIds.length,
      `duplicate related ID in ${domain.id}:${item.id}`,
    );
    assert.ok(!item.relatedIds.includes(item.id), `self relation in ${domain.id}:${item.id}`);

    for (const relatedId of item.relatedIds) {
      assert.ok(entryById.has(relatedId), `missing ${relatedId} from ${domain.id}:${item.id}`);
    }
  }
});

test("optional and invalid references resolve safely", () => {
  const sourceItem = { id: "source", relatedIds: ["target", "missing", "source"] };
  const target = { domain: { id: "security" }, item: { id: "target" } };
  const index = new Map([
    ["target", target],
    ["source", { domain: { id: "security" }, item: sourceItem }],
  ]);

  assert.deepEqual(resolveRelatedEntries({ id: "unrelated" }, index), []);
  assert.deepEqual(resolveRelatedEntries(sourceItem, index), [target]);
});

test("requested cross-domain and cross-category learning links exist", () => {
  const relations = [
    ["security-zero-trust", "design-zero-trust"],
    ["security-least-privilege", "design-least-privilege"],
    ["security-rate-limiting", "design-rate-limiting"],
    ["security-iommu", "hardware-iommu"],
    ["security-vpn", "networking-vpn"],
  ];

  for (const [sourceId, targetId] of relations) {
    assert.ok(entryById.get(sourceId)?.item.relatedIds?.includes(targetId));
    assert.ok(entryById.get(targetId)?.item.relatedIds?.includes(sourceId));
  }
});
