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

test("new domains provide complete, valid learning metadata", () => {
  const expectedDomains = new Map([
    ["databases", { label: "Databases", prefix: "databases-", categoryCount: 7 }],
    ["operating-systems", { label: "Operating Systems", prefix: "operating-systems-", categoryCount: 6 }],
    ["devops-infrastructure", { label: "DevOps & Infrastructure", prefix: "devops-", categoryCount: 7 }],
    ["computer-science", { label: "Computer Science & Programming", prefix: "computer-science-", categoryCount: 6 }],
  ]);
  const allowedDifficulty = new Set(["beginner", "intermediate", "advanced"]);

  for (const [domainId, expected] of expectedDomains) {
    const domain = KNOWLEDGE_DOMAINS.find((candidate) => candidate.id === domainId);
    assert.ok(domain, `missing domain ${domainId}`);
    assert.equal(domain.label, expected.label);
    assert.equal(domain.data.length, expected.categoryCount);

    for (const section of domain.data) {
      assert.ok(section.category.trim(), `empty category in ${domainId}`);
      assert.ok(section.items.length > 0, `empty category ${section.category}`);

      for (const item of section.items) {
        assert.ok(item.name.trim(), `empty entry name in ${domainId}`);
        assert.ok(item.desc.trim(), `empty description for ${item.id}`);
        assert.ok(item.example.trim(), `empty example for ${item.id}`);
        assert.ok(item.id.startsWith(expected.prefix), `unexpected ID ${item.id}`);
        assert.ok(allowedDifficulty.has(item.difficulty), `invalid difficulty for ${item.id}`);
        assert.ok(Array.isArray(item.tags) && item.tags.length > 0, `missing tags for ${item.id}`);
        assert.ok(item.tags.every((tag) => typeof tag === "string" && tag.trim()), `invalid tag for ${item.id}`);
        assert.equal(new Set(item.tags).size, item.tags.length, `duplicate tag for ${item.id}`);
      }
    }
  }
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

test("new domains link to relevant entries in the existing knowledge base", () => {
  const relations = [
    ["databases-postgresql", "databases-sql"],
    ["databases-connection-pooling", "connection-pooling"],
    ["databases-n-plus-one-query", "n-plus-one-query"],
    ["operating-systems-physical-memory", "ram-random-access-memory"],
    ["devops-reverse-proxy", "networking-proxy"],
    ["devops-tls-termination", "tls"],
    ["devops-distributed-tracing", "distributed-tracing"],
    ["computer-science-cpu-instruction", "isa-instruction-set-architecture"],
    ["computer-science-concurrency", "actor-model"],
  ];

  for (const [sourceId, targetId] of relations) {
    assert.ok(entryById.get(sourceId)?.item.relatedIds?.includes(targetId));
    assert.ok(entryById.has(targetId), `missing target ${targetId}`);
  }
});
