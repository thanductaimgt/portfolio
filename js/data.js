/*
 * All site content lives here — edit this file, not the HTML.
 *
 * To use your own photos: drop them into assets/images/ and change each
 * look's `src`. Portrait images (4:5 or 2:3) work best.
 */
window.PORTFOLIO = {
  site: {
    name: "Your Name",
    tagline: "Fashion Designer",
    location: "City, Country",
    email: "hello@example.com",
    instagram: "https://instagram.com/yourhandle",
    instagramHandle: "@yourhandle",
  },

  collections: [
    {
      id: "ss26",
      title: "SS26",
      name: "Salt & Silk",
      looks: [
        { src: "assets/images/ss26-01.svg", alt: "Look 01 placeholder", caption: "Look 01 — Bias-cut slip dress", detail: "Silk satin" },
        { src: "assets/images/ss26-02.svg", alt: "Look 02 placeholder", caption: "Look 02 — Draped column gown", detail: "Crêpe de chine" },
        { src: "assets/images/ss26-03.svg", alt: "Look 03 placeholder", caption: "Look 03 — Oversized linen shirt", detail: "Washed linen" },
        { src: "assets/images/ss26-04.svg", alt: "Look 04 placeholder", caption: "Look 04 — Wrap skirt", detail: "Organza" },
      ],
    },
    {
      id: "fw25",
      title: "FW25",
      name: "Night Garden",
      looks: [
        { src: "assets/images/fw25-01.svg", alt: "Look 01 placeholder", caption: "Look 01 — Sculpted wool coat", detail: "Double-faced wool" },
        { src: "assets/images/fw25-02.svg", alt: "Look 02 placeholder", caption: "Look 02 — Velvet evening set", detail: "Silk velvet" },
        { src: "assets/images/fw25-03.svg", alt: "Look 03 placeholder", caption: "Look 03 — Quilted jacket", detail: "Recycled nylon" },
        { src: "assets/images/fw25-04.svg", alt: "Look 04 placeholder", caption: "Look 04 — Pleated midi dress", detail: "Jacquard" },
      ],
    },
    {
      id: "sketchbook",
      title: "Sketchbook",
      name: "Process & Technical Flats",
      looks: [
        { src: "assets/images/sketch-01.svg", alt: "Sketch 01 placeholder", caption: "Moodboard — Salt & Silk", detail: "Research" },
        { src: "assets/images/sketch-02.svg", alt: "Sketch 02 placeholder", caption: "Illustration — Look 01", detail: "Gouache on paper" },
        { src: "assets/images/sketch-03.svg", alt: "Sketch 03 placeholder", caption: "Technical flat — Wrap skirt", detail: "Front / back" },
        { src: "assets/images/sketch-04.svg", alt: "Sketch 04 placeholder", caption: "Pattern cutting — Draped gown", detail: "Toile fitting" },
      ],
    },
  ],

  about: {
    portrait: "assets/images/portrait.svg",
    lead: "I design clothes that move with the body and hold a quiet point of view.",
    paragraphs: [
      "Replace this text with your story: where you trained, what you are drawn to, and the materials and techniques you keep coming back to.",
      "Describe your design process in a few sentences, from first research and sketches through pattern cutting and the final fitting.",
    ],
    facts: [
      { label: "2026", value: "SS26 collection — Salt & Silk" },
      { label: "2025", value: "FW25 collection — Night Garden" },
      { label: "2024", value: "BA Fashion Design, Your University" },
      { label: "2023", value: "Internship, Studio Name" },
    ],
  },
};
