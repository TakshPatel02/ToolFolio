export type Site = {
  name: string;
  url: string;
};

export type SiteCategory = {
  name: string;
  sites: Site[];
};

export const localSite: Site = {
  name: "Local app",
  url: "http://localhost:3000/",
};

export const siteCategories: SiteCategory[] = [
  {
    name: "AI & Assistants",
    sites: [
      { name: "ChatGPT", url: "https://chatgpt.com/" },
      { name: "Claude", url: "https://claude.ai/" },
      { name: "Gemini", url: "https://gemini.google.com/" },
    ],
  },
  {
    name: "Learn & Explore",
    sites: [
      { name: "Next.js", url: "https://nextjs.org/" },
      { name: "SQLBolt", url: "https://sqlbolt.com/" },
      { name: "ChaiCode Labs", url: "https://labs.chaicode.com/" },
      { name: "Masterji", url: "https://masterji.co/" },
    ],
  },
  {
    name: "Sketching",
    sites: [
      { name: "Excalidraw", url: "https://excalidraw.com/" },
      { name: "tldraw", url: "https://www.tldraw.com/" },
      { name: "Jojo Pen", url: "https://jojopen.com/" },
    ],
  },
  {
    name: "Design & UI",
    sites: [
      { name: "React Bits", url: "https://www.reactbits.dev/" },
      { name: "Best Free Fonts", url: "https://bestfreefonts.com/" },
      { name: "OriginKit", url: "https://www.originkit.dev/" },
      { name: "Bigjpg", url: "https://bigjpg.com/" },
    ],
  },
  {
    name: "Build & Ship",
    sites: [
      { name: "Vercel", url: "https://vercel.com/" },
      { name: "GitHub", url: "https://github.com/takshpatel02" },
    ],
  },
  {
    name: "My Projects",
    sites: [
      { name: "Shipyard FM", url: "https://shipyard-fm.vercel.app/" },
      { name: "Keiko Log", url: "https://keiko-log.vercel.app/" },
    ],
  },
  {
    name: "Watch & Listen",
    sites: [{ name: "YouTube", url: "https://www.youtube.com/" }],
  },
  {
    name: "Community",
    sites: [
      { name: "X", url: "https://x.com/" },
      { name: "LinkedIn", url: "https://www.linkedin.com/in/" },
    ],
  },
];
