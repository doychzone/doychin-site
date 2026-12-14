/* Shared site list. One object per line: to add a site, add one line.
   role: face | brand | separate     status: live | paused | soon     show:false hides a site everywhere.
   hosts: used when data-current is "auto" (hostname detection).
   items: optional small list under the purpose (plain text, or {label, href}). */
window.SITE_MAP = {
  version: 1,
  kicker: "All sites",
  title: "One body of work, a few places to find it",
  roles: [
    { id: "face", label: "Face", note: "The person" },
    { id: "brand", label: "Brand", note: "What you can use" },
    { id: "separate", label: "Separate projects", note: "Related, standalone" }
  ],
  sites: [
    { id: "doychin", role: "face", name: "Doychin Karshovski", host: "doychin.com", url: "https://www.doychin.com/", hosts: ["doychin.com", "www.doychin.com"], purpose: "Author, speaker and coach. Books, talks and one to one work.", items: ["iBreathe", "iSleep", "iPlay", "iEat", "iAm"] },
    { id: "makingsense", role: "brand", name: "Making Sense", mark: "umbrella", host: "makingsensegold.com", url: "https://makingsensegold.com/", hosts: ["makingsensegold.com", "www.makingsensegold.com"], purpose: "Closes the gap between medical advice and daily behavior.", motto: "Common sense has become gold", items: ["Longevity Compass", "Academy", "Executive", "Free: Newsletter with Pieces of Sense"] },
    { id: "theagegames", role: "separate", name: "The Age Games", host: "theagegames.com", url: "https://theagegames.com/", hosts: ["theagegames.com", "www.theagegames.com"], purpose: "Fitness games for people 35 and older.", motto: "Age is a number. Vitality is a choice. Play to win." },
    { id: "sensemost", role: "separate", name: "SenseMost", host: "sensemost.com", url: "https://sensemost.com/", hosts: ["sensemost.com", "www.sensemost.com"], purpose: "A longevity layer for hotels, resorts, SPA and wellness venues.", items: ["Assess", "Blueprint", "Build", "Evolve"], status: "live" },
    { id: "moytu", role: "separate", name: "Moytu", host: "moytu.com", url: "https://www.moytu.com/", hosts: ["moytu.com", "www.moytu.com"], purpose: "Technology that turns good intentions into consistent action.", status: "paused", statusLabel: "First test begins in May 2027" }
  ]
};
