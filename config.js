/* =========================================================
   SITE SETTINGS — edit this file, then redeploy on Vercel.
   ========================================================= */
window.SITE_CONFIG = {
  // 1) Your Formspree form ID (from formspree.io → New form → the part after /f/).
  //    Example: if your endpoint is https://formspree.io/f/xyzabcd, write "xyzabcd".
  FORMSPREE_ID: "",

  // 2) Starting prices in US dollars. Leave "" to show "Free quote" instead.
  //    Example: website: "300"  →  shows "From $300"
  SERVICE_PRICES: {
    website: "",
    store: "",
    apps: "",
    ai: ""
  },

  // 3) Project screenshots. Add a PNG (about 1600x900) next to index.html named
  //    project-<name>.png, then add <name> here.
  //    Names: callassist-voice, callassist, baltoro, peaklink, openbuild-hub, sarai, multipair-ai,
  //           viralclipper, triagent-studio, scrollstop, fastload
  //    Example: project-callassist.png  →  add "callassist"
  PROJECT_SCREENSHOTS: ["baltoro", "openbuild-hub"],

  // 4) Real client reviews only. The section stays hidden while this list is empty.
  //    Example: { quote: "…", name: "Client name", role: "Owner, Business name" }
  TESTIMONIALS: []
};
