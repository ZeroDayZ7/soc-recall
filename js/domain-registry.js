import { SECURITY_DATA } from "./data/security.js";
import { NETWORKING_DATA } from "./data/networking.js";
import { HARDWARE_DATA } from "./data/hardware.js";
import { DESIGN_PATTERNS_DATA } from "./data/design-patterns.js";

export const KNOWLEDGE_DOMAINS = [
  {
    id: "security",
    label: "Security",
    data: SECURITY_DATA,
  },
  {
    id: "networking",
    label: "Networking",
    data: NETWORKING_DATA,
  },
  {
    id: "hardware",
    label: "Hardware",
    data: HARDWARE_DATA,
  },
  {
    id: "design-patterns",
    label: "Software Architecture & Design",
    data: DESIGN_PATTERNS_DATA,
  },
];