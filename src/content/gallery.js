// Gallery photos and certificates. `src: null` renders a placeholder tile.
// When adding real photos: put them in /public/images/gallery/ and set src + width + height.

export const galleryFilters = ["All", "College", "Events", "Pokhara", "Work"];

// size: "tall" | "wide" | "big" | "small" controls the tile shape in the mosaic.
export const photos = [
  { id: "g1", src: null, caption: "Final-year project demo day", category: "College", size: "big" },
  { id: "g2", src: null, caption: "Phewa Lake at sunrise", category: "Pokhara", size: "tall" },
  { id: "g3", src: null, caption: "Workshop at Lovely Kastha Udhog", category: "Work", size: "small" },
  { id: "g4", src: null, caption: "Team hackathon night", category: "Events", size: "wide" },
  { id: "g5", src: null, caption: "Classroom monitoring test run", category: "College", size: "small" },
  { id: "g6", src: null, caption: "Machhapuchhre from Sarangkot", category: "Pokhara", size: "wide" },
  { id: "g7", src: null, caption: "Desk setup", category: "Work", size: "tall" },
  { id: "g8", src: null, caption: "Tech meetup", category: "Events", size: "small" },
  { id: "g9", src: null, caption: "Graduation", category: "College", size: "small" },
];

export const certificates = [
  { id: "c1", src: null, title: "Certificate title", issuer: "Issuer", year: "2025" },
  { id: "c2", src: null, title: "Certificate title", issuer: "Issuer", year: "2025" },
  { id: "c3", src: null, title: "Certificate title", issuer: "Issuer", year: "2024" },
];
