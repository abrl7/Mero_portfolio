// Gallery photos. To add one: put it in /public/images/gallery/ and add an entry below.
//   size:     "tall" | "wide" | "big" | "small" (tile shape in the mosaic)
//   w, h:     the image's pixel size (used to show the whole photo in the viewer)
//   position: optional, which part stays visible when the tile crops the photo ("50% 80%" = lower area)

export const galleryFilters = ["All", "College", "Sports"];

export const photos = [
  {
    id: "final-project-team-2",
    src: "/images/gallery/final-project-team-2.jpg",
    w: 1600,
    h: 1200,
    caption: "Final-year project defense day",
    category: "College",
    size: "big",
  },
  {
    id: "final-project-team-1",
    src: "/images/gallery/final-project-team-1.jpg",
    w: 1200,
    h: 1600,
    caption: "Final-year project team, Pokhara University (2026)",
    category: "College",
    size: "tall",
    position: "50% 60%",
  },
  {
    id: "pu-super-cup-2081",
    src: "/images/gallery/pu-super-cup-2081.jpg",
    w: 1200,
    h: 1600,
    caption: "Winners, Pokhara University Super Cup 2081",
    category: "Sports",
    size: "tall",
    position: "50% 75%",
  },
  {
    id: "futsal-champions",
    src: "/images/gallery/futsal-champions.jpg",
    w: 1200,
    h: 1600,
    caption: "Mavericks Presents Inter PU Futsal tournament champions- Vabi-G",
    category: "Sports",
    size: "big",
    position: "50% 80%",
  },
  {
    id: "intercollege-futsal-s2",
    src: "/images/gallery/intercollege-futsal-s2.jpg",
    w: 1200,
    h: 1600,
    caption: "LEO Intercollege Futsal Tournament, Season 2",
    category: "Sports",
    size: "big",
    position: "50% 50%",
  },
];

// Add certificates here ({ id, src, title, issuer, year }). The section is hidden while this is empty.
export const certificates = [];
