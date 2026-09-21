import type { ThemeColors } from "./db";

export interface ThemePreset {
  id: string;
  name: string;
  colors: ThemeColors;
}

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: "sand",
    name: "Warm Sand",
    colors: {
      cream: "#e7e1d3",
      surface: "#fdfbf6",
      surfaceSoft: "#f2ede1",
      ink: "#1e1c15",
      inkSoft: "#8b8471",
      accentYellow: "#f0c233",
      accentRed: "#ea5a3d",
      accentGreen: "#6f8f5b",
    },
  },
  {
    id: "ocean",
    name: "Ocean Mist",
    colors: {
      cream: "#dde7e6",
      surface: "#f7fbfb",
      surfaceSoft: "#e6eeee",
      ink: "#122023",
      inkSoft: "#5f7a7d",
      accentYellow: "#4fb3bf",
      accentRed: "#e0664f",
      accentGreen: "#4c8f6f",
    },
  },
  {
    id: "forest",
    name: "Forest",
    colors: {
      cream: "#e3e6d6",
      surface: "#f9faf4",
      surfaceSoft: "#ecefe0",
      ink: "#1c2116",
      inkSoft: "#767f61",
      accentYellow: "#c9a227",
      accentRed: "#b6553a",
      accentGreen: "#4f7a3c",
    },
  },
  {
    id: "rosewood",
    name: "Rosewood",
    colors: {
      cream: "#ecdfe0",
      surface: "#fdf7f7",
      surfaceSoft: "#f5e9ea",
      ink: "#231417",
      inkSoft: "#8c6b70",
      accentYellow: "#e0a94c",
      accentRed: "#c85a6b",
      accentGreen: "#79876a",
    },
  },
  {
    id: "slate",
    name: "Slate",
    colors: {
      cream: "#dfe2e6",
      surface: "#f8f9fb",
      surfaceSoft: "#e9ecef",
      ink: "#161a1f",
      inkSoft: "#6b7480",
      accentYellow: "#d3a53d",
      accentRed: "#c4634f",
      accentGreen: "#4a7a72",
    },
  },
];
