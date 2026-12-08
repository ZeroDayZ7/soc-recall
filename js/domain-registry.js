import { SECURITY_DATA } from "./data/security.js";
import { NETWORKING_DATA } from "./data/networking.js";
import { HARDWARE_DATA } from "./data/hardware.js";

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
];