import { SECURITY_DATA } from "./data/security.js";
import { NETWORKING_DATA } from "./data/networking.js";
import { HARDWARE_DATA } from "./data/hardware.js";
import { DESIGN_PATTERNS_DATA } from "./data/design-patterns.js";
import { DATABASES_DATA } from "./data/databases.js";
import { OPERATING_SYSTEMS_DATA } from "./data/operating-systems.js";
import { DEVOPS_INFRASTRUCTURE_DATA } from "./data/devops-infrastructure.js";
import { COMPUTER_SCIENCE_DATA } from "./data/computer-science.js";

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
  {
    id: "databases",
    label: "Databases",
    data: DATABASES_DATA,
  },
  {
    id: "operating-systems",
    label: "Operating Systems",
    data: OPERATING_SYSTEMS_DATA,
  },
  {
    id: "devops-infrastructure",
    label: "DevOps & Infrastructure",
    data: DEVOPS_INFRASTRUCTURE_DATA,
  },
  {
    id: "computer-science",
    label: "Computer Science & Programming",
    data: COMPUTER_SCIENCE_DATA,
  },
];