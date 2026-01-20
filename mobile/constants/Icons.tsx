import { FontAwesome5, MaterialIcons, Ionicons } from "@expo/vector-icons";

export const categoryIconConfig = {
  Sanitation: {
    id: "sanitation",
    heading: "Sanitation",
    lib: FontAwesome5,
    name: "trash",
  },
  Traffic: {
    id: "traffic",
    heading: "Traffic",
    lib: FontAwesome5,
    name: "car",
  },
  Police: {
    id: "police",
    heading: "Police",
    lib: FontAwesome5,
    name: "shield-alt",
  },
  Utility: {
    id: "utility",
    heading: "Utility",
    lib: MaterialIcons,
    name: "lightbulb-outline",
  },
  Water: {
    id: "water",
    heading: "Water",
    lib: Ionicons,
    name: "water-outline",
  },
  Electricity: {
    id: "electricity",
    heading: "Electricity",
    lib: MaterialIcons,
    name: "bolt",
  },
  Road: {
    id: "road",
    heading: "Road",
    lib: FontAwesome5,
    name: "road",
  },
  Noise: {
    id: "noise",
    heading: "Noise",
    lib: Ionicons,
    name: "volume-high-outline",
  },
  Environment: {
    id: "environment",
    heading: "Environment",
    lib: FontAwesome5,
    name: "leaf",
  },
  Health: {
    id: "health",
    heading: "Health",
    lib: FontAwesome5,
    name: "hospital",
  },
  Animal: {
    id: "animal",
    heading: "Animal",
    lib: FontAwesome5,
    name: "paw",
  },
  Fire: {
    id: "fire",
    heading: "Fire",
    lib: FontAwesome5,
    name: "fire",
  },
  Construction: {
    id: "construction",
    heading: "Construction",
    lib: FontAwesome5,
    name: "hammer",
  },
  Corruption: {
    id: "corruption",
    heading: "Corruption",
    lib: FontAwesome5,
    name: "gavel",
  },
  Other: {
    id: "other",
    heading: "Other",
    lib: Ionicons,
    name: "ellipsis-horizontal",
  },
} as const;




export const IssueStatusColor = {
  URGENT: {
    color: "#f87171",   // soft red
    bgColor: "#3b1d1d", // dark red tint
  },
  IN_PROGRESS: {
    color: "#60a5fa",   // soft blue
    bgColor: "#1e2f4a", // dark blue tint
  },
  SOLVED: {
    color: "#4ade80",   // soft green
    bgColor: "#1f3a2a", // dark green tint
  },
  PENDING: {
    color: "#fbbf24",   // soft amber
    bgColor: "#3a2f1a", // dark amber tint
  },
} as const;

