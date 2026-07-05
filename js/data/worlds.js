// =========================================================
// WORLD CONFIGS
// This is the heart of the "World Engine" architecture: a world is just DATA
// (theme colors, ground color, object placements) fed into WorldBuilder.
// Adding world #15 means adding a config object here — never touching engine code.
// `objects[].shape` references a builder function in engine.js's SHAPE_LIBRARY.
// =========================================================

export const WORLDS = [
  {
    id: "home", name: "Home", emoji: "🏠", unlockLevel: 1,
    skyTop: "#BFD7FF", skyBottom: "#F7F9FC", ground: "#EADFC8", accent: "#3D5AFE",
    description: "Furniture & everyday objects",
    objects: [
      { id: "chair", shape: "chair", color: "#8B5E3C", position: [-3, 0, 2] },
      { id: "table", shape: "table", color: "#C79A5B", position: [2, 0, 1] },
      { id: "sofa", shape: "sofa", color: "#FF7A45", position: [-2, 0, -3] },
      { id: "lamp", shape: "lamp", color: "#FFC93C", position: [4, 0, -2] },
      { id: "window", shape: "window", color: "#3D5AFE", position: [0, 0, -5] },
      { id: "door", shape: "door", color: "#2ECC71", position: [5, 0, 3] }
    ]
  },
  {
    id: "kitchen", name: "Kitchen", emoji: "🍳", unlockLevel: 1,
    skyTop: "#FFE7C2", skyBottom: "#FFF7E8", ground: "#F1E4CF", accent: "#FF7A45",
    description: "Food & kitchenware",
    objects: [
      { id: "apple", shape: "apple", color: "#FF4757", position: [-2, 0, 1] },
      { id: "cup", shape: "cup", color: "#3D5AFE", position: [1, 0, 2] },
      { id: "bottle", shape: "bottle", color: "#2ECC71", position: [3, 0, -1] },
      { id: "plate", shape: "plate", color: "#FFFFFF", position: [-1, 0, -3] },
      { id: "kettle", shape: "kettle", color: "#8A94A6", position: [4, 0, 2] },
      { id: "fridge", shape: "fridge", color: "#E7EAF1", position: [-4, 0, -2] }
    ]
  },
  {
    id: "school", name: "School", emoji: "🏫", unlockLevel: 2,
    skyTop: "#D8E4FF", skyBottom: "#F7F9FC", ground: "#DCC9A3", accent: "#FFC93C",
    description: "Classroom essentials",
    objects: [
      { id: "book", shape: "book", color: "#3D5AFE", position: [-3, 0, -1] },
      { id: "pencil", shape: "pencil", color: "#FFC93C", position: [1, 0, 2] },
      { id: "backpack", shape: "backpack", color: "#FF4757", position: [3, 0, -2] },
      { id: "computer", shape: "computer", color: "#14161F", position: [-1, 0, 3] },
      { id: "clock", shape: "clock", color: "#FF7A45", position: [4, 0, 1] },
      { id: "globe", shape: "globe", color: "#2ECC71", position: [-4, 0, 1] }
    ]
  },
  {
    id: "forest", name: "Forest", emoji: "🌳", unlockLevel: 2,
    skyTop: "#BFE8C8", skyBottom: "#EAF7EE", ground: "#4E9950", accent: "#2ECC71",
    description: "Nature & wildlife",
    objects: [
      { id: "tree", shape: "tree", color: "#2ECC71", position: [-3, 0, -2] },
      { id: "flower", shape: "flower", color: "#FF4757", position: [1, 0, 2] },
      { id: "bird", shape: "bird", color: "#3D5AFE", position: [2, 1.6, -1] },
      { id: "mushroom", shape: "mushroom", color: "#FF7A45", position: [-1, 0, 3] },
      { id: "pond", shape: "pond", color: "#3D5AFE", position: [4, 0, 1] },
      { id: "log", shape: "log", color: "#8B5E3C", position: [-4, 0, 0] }
    ]
  },
  {
    id: "space", name: "Space", emoji: "🚀", unlockLevel: 3,
    skyTop: "#0B0F2E", skyBottom: "#1A1D4A", ground: "#2A2E5C", accent: "#FFC93C",
    description: "The final frontier",
    objects: [
      { id: "rocket", shape: "rocket", color: "#E7EAF1", position: [-2, 0, -2] },
      { id: "planet", shape: "planet", color: "#FF7A45", position: [3, 1.2, 1] },
      { id: "star", shape: "star", color: "#FFC93C", position: [-4, 2, 2] },
      { id: "astronaut", shape: "astronaut", color: "#FFFFFF", position: [1, 0, 3] },
      { id: "satellite", shape: "satellite", color: "#8A94A6", position: [4, 1.5, -2] },
      { id: "moon", shape: "moon", color: "#E7EAF1", position: [-1, 1.8, -4] }
    ]
  },

  // ---- Configured & ready — content authoring in progress (same engine, new data) ----
  { id: "city", name: "City", emoji: "🏙", unlockLevel: 4, skyTop: "#CFE0FF", skyBottom: "#F7F9FC", ground: "#9AA3AF", accent: "#3D5AFE", description: "Urban life", objects: [] },
  { id: "transportation", name: "Transportation", emoji: "🚗", unlockLevel: 4, skyTop: "#D7E9FF", skyBottom: "#F7F9FC", ground: "#7C8896", accent: "#FF4757", description: "Getting around", objects: [] },
  { id: "beach", name: "Beach", emoji: "🏖", unlockLevel: 5, skyTop: "#BFEFFF", skyBottom: "#FFF7E0", ground: "#F4E3B2", accent: "#FFC93C", description: "Sun & sea", objects: [] },
  { id: "supermarket", name: "Supermarket", emoji: "🛒", unlockLevel: 5, skyTop: "#E4E9FF", skyBottom: "#F7F9FC", ground: "#DCE1EA", accent: "#2ECC71", description: "Grocery shopping", objects: [] },
  { id: "hospital", name: "Hospital", emoji: "🏥", unlockLevel: 6, skyTop: "#E9F3FF", skyBottom: "#FFFFFF", ground: "#E7EAF1", accent: "#FF4757", description: "Health & care", objects: [] },
  { id: "ocean", name: "Ocean", emoji: "🐠", unlockLevel: 6, skyTop: "#0E6BA8", skyBottom: "#0A4A75", ground: "#0C5A8A", accent: "#2ECC71", description: "Under the sea", objects: [] },
  { id: "castle", name: "Castle", emoji: "🏰", unlockLevel: 7, skyTop: "#D9CFFF", skyBottom: "#F1ECFF", ground: "#8A94A6", accent: "#6C4FFF", description: "Medieval wonder", objects: [] },
  { id: "farm", name: "Farm", emoji: "🐄", unlockLevel: 7, skyTop: "#D6EAFF", skyBottom: "#FFF7E0", ground: "#C9A876", accent: "#FF7A45", description: "Country life", objects: [] },
  { id: "mountains", name: "Mountains", emoji: "🏞", unlockLevel: 8, skyTop: "#CFE3F5", skyBottom: "#FFFFFF", ground: "#E4E8EC", accent: "#8A94A6", description: "The great outdoors", objects: [] }
];

export function getWorld(id) {
  return WORLDS.find(w => w.id === id);
}
