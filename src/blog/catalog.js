// Metadata stays small; article bodies load only when a reader opens a post.
export const posts = [
  {
    slug: "nvidia-financing-chip-demand",
    title: "NVIDIA Is Financing the Market for Its Chips",
    subtitle: "NVIDIA’s guarantees, its customers’ orders, and the China crackdown.",
    description: "An investigation into NVIDIA’s $668 billion in commitments and maximum guarantee exposure, the demand it finances, and the export controls putting its sales channels under scrutiny.",
    date: "2026-12-09",
    tags: ["AI", "Finance", "Export Controls"],
    cover: {
      src: "/blog/nvidia-financing-chip-demand.webp",
      alt: "Lester Freamon speaking in a scene from The Wire.",
      width: 480, height: 360,
      accent: "gold",
    },
    load: () => import("./posts/nvidia-financing-chip-demand.js"),
  },
  {
    slug: "who-gets-to-decide-what-ai-is-for",
    title: "Who gets to decide what AI is for?",
    subtitle: "Demis Hassabis’s optimism, the dissent within DeepMind, and why learning how AI works cannot wait.",
    description: "On learning the fundamentals, questioning the uses of AI, and keeping public decisions open to scrutiny.",
    date: "2026-10-22",
    tags: ["AI", "Society"],
    cover: {
      src: "/blog/ai-information-apertures.webp",
      alt: "Cobalt architectural planes with coral and ivory openings onto a distant landscape.",
      width: 1672, height: 941,
      accent: "coral",
    },
    load: () => import("./posts/hassabis.js"),
  },
  {
    slug: "warsh-and-the-independent-fed",
    title: "The skeptic inherits the Fed.",
    subtitle: "Kevin Warsh, Jackson Hole, and the lonely work of saying no.",
    description: "How Warsh’s Jackson Hole speech set up September’s rate increase.",
    date: "2026-09-20",
    tags: ["Economics", "Institutions"],
    cover: {
      src: "/blog/jackson-hole-dawn.webp",
      alt: "Slate-blue Tetons above Jackson Lake, lit by a muted gold dawn.",
      width: 1672, height: 941,
      accent: "gold",
    },
    load: () => import("./posts/warsh.js"),
  },
];

export const topics = [...new Set(posts.flatMap((post) => post.tags))].sort();
export const formatDate = (date) => new Intl.DateTimeFormat("en-US", {
  month: "short", day: "numeric", year: "numeric", timeZone: "UTC",
}).format(new Date(`${date}T00:00:00Z`));

export function selectPosts({ query = "", topic = "All", sort = "newest" } = {}) {
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  return posts.filter((post) => (topic === "All" || post.tags.includes(topic)) &&
    words.every((word) => `${post.title} ${post.subtitle} ${post.description} ${post.tags.join(" ")}`.toLowerCase().includes(word)))
    .sort((a, b) => sort === "title" ? a.title.localeCompare(b.title) :
      sort === "oldest" ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date));
}
