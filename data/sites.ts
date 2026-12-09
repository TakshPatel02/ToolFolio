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
    name: "Components & UI",
    sites: [
      { name: "React Bits", url: "https://www.reactbits.dev/" },
      { name: "Fancy Components", url: "https://www.fancycomponents.dev/" },
      { name: "Number Flow", url: "https://number-flow.barvian.me/" },
      { name: "shadcn/ui", url: "https://ui.shadcn.com/" },
      { name: "OriginKit", url: "https://www.originkit.dev/" },
      { name: "Canvas UI", url: "https://canvasui.dev/" },
      { name: "21st.dev", url: "https://21st.dev/" },
      { name: "Framer University", url: "https://framer.university/resources" }
    ],
  },
  {
    name: "Inspiration",
    sites: [
      { name: "Pinterest", url: "https://in.pinterest.com/" },
      { name: "Design Spells", url: "https://designspells.com/" },
      { name: "Vibrant", url: "https://vibrant.design/" },
      { name: "Wall of Portfolios", url: "https://www.wallofportfolios.in/" },
      { name: "Footer.design", url: "https://www.footer.design/" },
      { name: "Navbar Gallery", url: "https://navbar.gallery/" },
      { name: "Cosmos", url: "https://www.cosmos.so/" },
    ],
  },
  {
    name: "AI & Assistants",
    sites: [
      { name: "ChatGPT", url: "https://chatgpt.com/" },
      { name: "Claude", url: "https://claude.ai/" },
      { name: "Gemini", url: "https://gemini.google.com/" },
      { name: "Skills.sh", url: "https://www.skills.sh/" },
      { name: "Stitch", url: "https://stitch.google.com/" },
    ],
  },
  {
    name: "Learn & Explore",
    sites: [
      { name: "Next.js", url: "https://nextjs.org/" },
      { name: "SQLBolt", url: "https://sqlbolt.com/" },
      { name: "ChaiCode Labs", url: "https://labs.chaicode.com/" },
      { name: "Soloheads", url: "https://www.soloheads.com/" },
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
    name: "Image Tools",
    sites: [{ name: "Bigjpg", url: "https://bigjpg.com/" }],
  },
  {
    name: "Fonts",
    sites: [
      { name: "Best Free Fonts", url: "https://bestfreefonts.com/" },
      { name: "Google Fonts", url: "https://fonts.google.com/" },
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
      {
        name: "Shipyard FM (custom music player)",
        url: "https://shipyard-fm.vercel.app/",
      },
      {
        name: "Keiko Log (playlist tracker)",
        url: "https://keiko-log.vercel.app/",
      },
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
      { name: "Masterji", url: "https://masterji.co/" },
    ],
  },
];
