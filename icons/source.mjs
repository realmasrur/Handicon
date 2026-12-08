// Handicon: source of truth for every icon.
// Each icon is drawn on a 24x24 grid, stroke only, round caps and joins.
// Bodies use only self-closing <path>, <circle> and <rect> tags.

const r2 = (n) => Math.round(n * 100) / 100;
const polar = (cx, cy, r, deg) => {
  const a = (deg * Math.PI) / 180;
  return [r2(cx + r * Math.cos(a)), r2(cy + r * Math.sin(a))];
};

const dot = (cx, cy, r = 1) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="currentColor" stroke="none"/>`;

const ring = '<circle cx="12" cy="12" r="9"/>';

// Smooth four-point sparkle centred on (cx, cy) with radius r.
const star = (cx, cy, r) => {
  const a = r2(r * 0.06), b = r2(r * 0.31);
  const P = (x, y) => r2(cx + x) + " " + r2(cy + y);
  return (
    "M" + P(0, -r) +
    "C" + P(a, -b) + " " + P(b, -a) + " " + P(r, 0) +
    "C" + P(b, a) + " " + P(a, b) + " " + P(0, r) +
    "C" + P(-a, b) + " " + P(-b, a) + " " + P(-r, 0) +
    "C" + P(-b, -a) + " " + P(-a, -b) + " " + P(0, -r) + "z"
  );
};

// Network node and the line between two nodes, trimmed so it stops at the node edges.
const NODE_R = 1.9;
const node = (x, y) => '<circle cx="' + x + '" cy="' + y + '" r="' + NODE_R + '"/>';
const link = (x1, y1, x2, y2) => {
  const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
  const ux = dx / len, uy = dy / len;
  return (
    '<path d="M' + r2(x1 + ux * NODE_R) + " " + r2(y1 + uy * NODE_R) +
    "L" + r2(x2 - ux * NODE_R) + " " + r2(y2 - uy * NODE_R) + '"/>'
  );
};

const gearPath = () => {
  const pts = [];
  for (let k = 0; k < 8; k++) {
    const a = k * 45 - 90;
    for (const [da, r] of [[-17, 7.3], [-10, 9.3], [10, 9.3], [17, 7.3]]) {
      pts.push(polar(12, 12, r, a + da).join(" "));
    }
  }
  return `M${pts.join("L")}z`;
};

const starPath = () => {
  const pts = [];
  for (let k = 0; k < 10; k++) {
    const r = k % 2 === 0 ? 9.2 : 4.2;
    pts.push(polar(12, 12.9, r, -90 + k * 36).join(" "));
  }
  return `M${pts.join("L")}z`;
};

// A spoke of a spinner: a short line from radius r1 to r2 at angle a, optionally faded.
const ray = (a, r1, r2, op) => {
  const [x1, y1] = polar(12, 12, r1, a);
  const [x2, y2] = polar(12, 12, r2, a);
  return '<path d="M' + x1 + " " + y1 + "L" + x2 + " " + y2 + '"' + (op < 1 ? ' opacity="' + op + '"' : "") + "/>";
};

const star5 = (cx, cy, R, ri) => {
  const pts = [];
  for (let k = 0; k < 10; k++) pts.push(polar(cx, cy, k % 2 === 0 ? R : ri, -90 + k * 36).join(" "));
  return `M${pts.join("L")}z`;
};
// Scalloped seal outline: radius wobbles n times around the circle.
const seal = (cx, cy, R, n, amp) => {
  const pts = [];
  const steps = n * 8;
  for (let k = 0; k < steps; k++) {
    const t = (k / steps) * Math.PI * 2;
    const r = R + amp * Math.cos(n * t);
    pts.push(r2(cx + r * Math.sin(t)) + " " + r2(cy - r * Math.cos(t)));
  }
  return `M${pts.join("L")}z`;
};

const defs = [
  // Row 1
  ["message", "Communication", ["chat", "comment", "bubble", "talk"],
    `<path d="M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-8l-4 3.5V17H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/>${dot(8, 10.5)}${dot(12, 10.5)}${dot(16, 10.5)}`],
  ["code", "Developer", ["developer", "programming", "brackets", "html"],
    `<path d="m8 8-4 4 4 4"/><path d="m16 8 4 4-4 4"/><path d="m13.5 5-3 14"/>`],
  ["analytics", "Data", ["chart", "bars", "stats", "report", "graph"],
    `<path d="M3 20.5h18"/><rect x="5" y="15" width="3.5" height="5.5" rx="1"/><rect x="10.25" y="10" width="3.5" height="10.5" rx="1"/><rect x="15.5" y="4" width="3.5" height="16.5" rx="1"/>`],
  ["wallet", "Account", ["money", "payment", "finance", "billing"],
    `<rect x="3" y="6.5" width="18" height="13.5" rx="2.5"/><path d="m6 6.5 9-2.7a1.3 1.3 0 0 1 1.6.9l.4 1.8"/><path d="M21 11h-3.2a2.25 2.25 0 0 0 0 4.5H21"/>`],
  ["image", "Media", ["photo", "picture", "gallery", "landscape"],
    `<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="15.5" cy="9.5" r="1.6"/><path d="m3.5 17 5-5 4 4 2.5-2.5 5.5 5.5"/>`],
  ["video", "Media", ["play", "movie", "film", "youtube", "player"],
    `<rect x="3" y="5" width="18" height="14" rx="4"/><path d="M10.5 9.5v5l4-2.5z"/>`],
  ["zap", "Developer", ["bolt", "lightning", "power", "fast", "energy"],
    `<path d="M13 2.5 5 13.5h6l-1 8 8-11h-6z"/>`],
  ["settings", "Account", ["gear", "cog", "preferences", "options", "config"],
    `<path d="${gearPath()}"/><circle cx="12" cy="12" r="3"/>`],

  // Row 2
  ["search", "Interface", ["find", "magnifier", "lookup", "zoom"],
    `<circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.9-4.9"/>`],
  ["bell", "Communication", ["notification", "alert", "alarm", "ring"],
    `<path d="M6 17v-6a6 6 0 0 1 12 0v6l1.5 1.5h-15z"/><path d="M10 21a2 2 0 0 0 4 0"/>`],
  ["calendar", "Interface", ["date", "schedule", "event", "planner"],
    `<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M8 3v4M16 3v4M3.5 10h17"/>${dot(8, 14, 0.9)}${dot(12, 14, 0.9)}${dot(16, 14, 0.9)}${dot(8, 17.4, 0.9)}${dot(12, 17.4, 0.9)}${dot(16, 17.4, 0.9)}`],
  ["mail", "Communication", ["email", "envelope", "inbox", "message"],
    `<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7 8.5 6.5L20.5 7"/>`],
  ["folder", "Files", ["directory", "files", "storage"],
    `<path d="M3 7.5a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>`],
  ["file-text", "Files", ["document", "page", "doc", "text", "paper"],
    `<path d="M14 3H7.5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V7.5z"/><path d="M14 3v3.5a1 1 0 0 0 1 1h3.5"/><path d="M9 12.5h6M9 16h6"/>`],
  ["cloud-upload", "Files", ["upload", "sync", "backup", "storage"],
    `<path d="M7.5 18.5a4 4 0 0 1-.5-7.97 5.5 5.5 0 0 1 10.6-1.1A4.5 4.5 0 0 1 17 18.5z"/><path d="M12 16v-5.5m0 0-2.2 2.2M12 10.5l2.2 2.2"/>`],
  ["cloud-download", "Files", ["download", "sync", "save", "storage"],
    `<path d="M7.5 18.5a4 4 0 0 1-.5-7.97 5.5 5.5 0 0 1 10.6-1.1A4.5 4.5 0 0 1 17 18.5z"/><path d="M12 10.5V16m0 0-2.2-2.2M12 16l2.2-2.2"/>`],

  // Row 3
  ["link", "Communication", ["chain", "url", "connect", "attach"],
    `<path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1"/><path d="M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1"/>`],
  ["user", "Account", ["person", "profile", "avatar", "account"],
    `<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c0-4 3.4-6.5 7.5-6.5s7.5 2.5 7.5 6.5z"/>`],
  ["users", "Account", ["people", "team", "group", "community"],
    `<circle cx="8.5" cy="8" r="3"/><path d="M2.5 19.5c0-3.3 2.6-5.5 6-5.5s6 2.2 6 5.5z"/><circle cx="16.5" cy="8" r="3"/><path d="M15.8 14.2c3 .2 5.7 2 5.7 5.3"/>`],
  ["lock", "Account", ["secure", "password", "private", "padlock"],
    `<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>${dot(12, 14.8, 1.2)}<path d="M12 15.5v2"/>`],
  ["shield-check", "Account", ["security", "protect", "verified", "safe"],
    `<path d="M12 3 4.5 5.8v5.7c0 4.6 3.1 8 7.5 9.5 4.4-1.5 7.5-4.9 7.5-9.5V5.8z"/><path d="m8.8 12 2.2 2.2 4.2-4.4"/>`],
  ["trash", "Actions", ["delete", "remove", "bin", "garbage"],
    `<path d="M4 6.5h16"/><path d="M9.5 6.5v-2a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v2"/><path d="m6 6.5 1 12.5a2 2 0 0 0 2 1.8h6a2 2 0 0 0 2-1.8l1-12.5"/><path d="M10 10.5v6M14 10.5v6"/>`],
  ["star", "Interface", ["favorite", "rating", "bookmark", "review"],
    `<path d="${starPath()}"/>`],
  ["heart", "Interface", ["like", "love", "favorite", "health"],
    `<path d="M12 20.5C7 17 3.5 13.8 3.5 9.8A4.3 4.3 0 0 1 12 8a4.3 4.3 0 0 1 8.5 1.8c0 4-3.5 7.2-8.5 10.7z"/>`],

  // Row 4
  ["map-pin", "Interface", ["location", "place", "marker", "gps"],
    `<path d="M12 21s-6.5-5.7-6.5-11a6.5 6.5 0 0 1 13 0c0 5.3-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.5"/>`],
  ["home", "Interface", ["house", "main", "start", "building"],
    `<path d="m3.5 11 8.5-7.5 8.5 7.5"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5h4v5"/>`],
  ["grid", "Interface", ["layout", "dashboard", "tiles", "squares"],
    `<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>`],
  ["toggle-on", "Interface", ["switch", "on", "enabled", "control"],
    `<rect x="2" y="7" width="20" height="10" rx="5"/><circle cx="16.5" cy="12" r="2.6" fill="currentColor"/>`],
  ["toggle-off", "Interface", ["switch", "off", "disabled", "control"],
    `<rect x="2" y="7" width="20" height="10" rx="5"/><circle cx="7.5" cy="12" r="2.6"/>`],
  ["refresh", "Actions", ["reload", "sync", "update", "repeat"],
    `<path d="M20 11a8 8 0 0 0-14.4-4.3L4 8.5"/><path d="M4 4v4.5h4.5"/><path d="M4 13a8 8 0 0 0 14.4 4.3l1.6-1.8"/><path d="M20 20v-4.5h-4.5"/>`],
  ["share", "Communication", ["network", "social", "connect", "send"],
    `<circle cx="6" cy="12" r="2.5"/><circle cx="17.5" cy="6" r="2.5"/><circle cx="17.5" cy="18" r="2.5"/><path d="m8.2 10.8 7.1-3.6M8.2 13.2l7.1 3.6"/>`],
  ["download", "Files", ["save", "get", "import", "tray"],
    `<path d="M12 4v11m0 0-4-4m4 4 4-4"/><path d="M4.5 16v3.5h15V16"/>`],

  // Row 5
  ["plus-circle", "Actions", ["add", "new", "create"],
    `${ring}<path d="M12 8v8M8 12h8"/>`],
  ["minus-circle", "Actions", ["remove", "subtract", "less"],
    `${ring}<path d="M8 12h8"/>`],
  ["check-circle", "Actions", ["done", "success", "complete", "ok"],
    `${ring}<path d="m8.2 12.3 2.6 2.6 5-5.3"/>`],
  ["x-circle", "Actions", ["close", "cancel", "error", "clear"],
    `${ring}<path d="m9 9 6 6m0-6-6 6"/>`],
  ["arrow-left-circle", "Arrows", ["back", "previous", "left"],
    `${ring}<path d="M16 12H8m0 0 3.5-3.5M8 12l3.5 3.5"/>`],
  ["arrow-right-circle", "Arrows", ["next", "forward", "right"],
    `${ring}<path d="M8 12h8m0 0-3.5-3.5M16 12l-3.5 3.5"/>`],
  ["arrow-up-circle", "Arrows", ["top", "up", "upload"],
    `${ring}<path d="M12 16V8m0 0-3.5 3.5M12 8l3.5 3.5"/>`],
  ["arrow-down-circle", "Arrows", ["bottom", "down", "download"],
    `${ring}<path d="M12 8v8m0 0-3.5-3.5M12 16l3.5-3.5"/>`],

  // Row 6
  ["crop", "Design", ["trim", "resize", "frame", "cut"],
    `<path d="M6.5 3v14.5H21"/><path d="M3 6.5h14.5V21"/>`],
  ["scan", "Design", ["fullscreen", "expand", "focus", "frame"],
    `<path d="M4 9V6a2 2 0 0 1 2-2h3M15 4h3a2 2 0 0 1 2 2v3M20 15v3a2 2 0 0 1-2 2h-3M9 20H6a2 2 0 0 1-2-2v-3"/><path d="M8 12h8"/>`],
  ["chevron-down", "Arrows", ["caret", "expand", "dropdown", "more"],
    `<path d="m6 9.5 6 6 6-6"/>`],
  ["chevron-up", "Arrows", ["caret", "collapse", "less"],
    `<path d="m6 14.5 6-6 6 6"/>`],
  ["chevron-left", "Arrows", ["caret", "back", "previous"],
    `<path d="m14.5 6-6 6 6 6"/>`],
  ["chevron-right", "Arrows", ["caret", "next", "forward"],
    `<path d="m9.5 6 6 6-6 6"/>`],
  ["menu", "Interface", ["hamburger", "list", "navigation", "lines"],
    `<path d="M4 7h16M4 12h16M4 17h16"/>`],
  ["apps", "Interface", ["launcher", "tiles", "modules", "squares"],
    `${dot(6, 6, 1.3)}${dot(12, 6, 1.3)}${dot(18, 6, 1.3)}${dot(6, 12, 1.3)}${dot(12, 12, 1.3)}${dot(18, 12, 1.3)}${dot(6, 18, 1.3)}${dot(12, 18, 1.3)}${dot(18, 18, 1.3)}`],

  // Row 7
  ["brush", "Design", ["paint", "art", "draw", "style"],
    `<path d="M20.5 3.5 12 12"/><path d="m9 11.5 3.5 3.5c0 3-2 5.5-6 5.5-2 0-3-.5-3.5-.5 1.5-1 2-2.5 2-4 0-2.3 1.7-4.5 4-4.5z"/>`],
  ["pencil", "Design", ["edit", "write", "draw", "compose"],
    `<path d="m4 20 1-4.5L16.5 4a2.1 2.1 0 0 1 3 3L8 18.5z"/><path d="m14.5 6 3 3"/>`],
  ["wand", "Design", ["magic", "ai", "sparkle", "auto"],
    `<path d="M14 7.5 16.5 10 7 19.5a1.77 1.77 0 0 1-2.5-2.5z"/><path d="M7 3.5v4M5 5.5h4"/><path d="M18 15.5v4M16 17.5h4"/>`],
  ["box", "Developer", ["package", "cube", "3d", "product"],
    `<path d="M12 3 4 7.5v9L12 21l8-4.5v-9z"/><path d="M4 7.5 12 12l8-4.5M12 12v9"/>`],
  ["layers", "Design", ["stack", "levels", "copy", "arrange"],
    `<path d="m12 3.5 8.5 4.5-8.5 4.5L3.5 8z"/><path d="m3.5 12 8.5 4.5 8.5-4.5"/><path d="m3.5 16 8.5 4.5 8.5-4.5"/>`],
  ["pie-chart", "Data", ["chart", "stats", "analytics", "share"],
    `<path d="M12 12.75v-7.5a7.5 7.5 0 1 0 7.5 7.5z"/><path d="M14.5 3.75a6.5 6.5 0 0 1 6.5 6.5h-6.5z"/>`],
  ["trending-up", "Data", ["growth", "increase", "stats", "arrow"],
    `<path d="m3.5 17 6-6 4 4 7-7.5"/><path d="M15.5 7.5h5v5"/>`],
  ["bar-chart", "Data", ["chart", "stats", "levels", "signal"],
    `<rect x="4" y="13" width="4" height="7" rx="1"/><rect x="10" y="8.5" width="4" height="11.5" rx="1"/><rect x="16" y="4" width="4" height="16" rx="1"/>`],

  // Added after v0.1
  ["send", "Communication", ["paper plane", "submit", "message", "share"],
    `<path d="M20.5 3.5 3.5 10.5l6.5 3 3 6.5z"/><path d="m10 13.5 10.5-10"/>`],
  ["bookmark", "Interface", ["save", "ribbon", "favorite", "read later"],
    `<path d="M7 3.5h10a1 1 0 0 1 1 1v16l-6-4.5-6 4.5v-16a1 1 0 0 1 1-1z"/>`],
  ["users-group", "Account", ["people", "team", "community", "members", "audience"],
    `<circle cx="12" cy="8" r="3"/><path d="M6.5 20.5c0-3.3 2.4-5.5 5.5-5.5s5.5 2.2 5.5 5.5z"/><circle cx="4.8" cy="9.5" r="2"/><path d="M1.5 18c0-2.2 1.3-3.8 3.3-3.8.5 0 .9.1 1.3.2"/><circle cx="19.2" cy="9.5" r="2"/><path d="M22.5 18c0-2.2-1.3-3.8-3.3-3.8-.5 0-.9.1-1.3.2"/>`],

  // ---- AI ----
  ["brain", "AI", ["ai", "mind", "intelligence", "think", "memory"],
    `<path d="M12 5A2.6 2.6 0 0 0 7.5 5.2A2.6 2.6 0 0 0 4.5 8.5A4.5 4.5 0 0 0 4.5 15A3 3 0 0 0 8 19A2.6 2.6 0 0 0 12 19.5V5"/><path d="M12 5A2.6 2.6 0 0 1 16.5 5.2A2.6 2.6 0 0 1 19.5 8.5A4.5 4.5 0 0 1 19.5 15A3 3 0 0 1 16 19A2.6 2.6 0 0 1 12 19.5"/><path d="M8.5 10.5c1.4 0 2.5.9 3.5 2.5M15.5 10.5c-1.4 0-2.5.9-3.5 2.5"/>`],
  ["bot", "AI", ["ai", "assistant", "chatbot", "agent", "helper"],
    `<rect x="4" y="8" width="16" height="11.5" rx="4"/><path d="M12 8V5.2"/><circle cx="12" cy="4" r="1.2"/><path d="M2 12.5v3M22 12.5v3M10.2 16.8h3.6"/>${dot(9, 13.2, 1.1)}${dot(15, 13.2, 1.1)}`],
  ["sparkles", "AI", ["ai", "magic", "new", "generate", "shine", "stars"],
    `<path d="${star(10, 11, 6.5)}"/><path d="${star(18.5, 5, 2.5)}"/><path d="${star(17.5, 18, 3)}"/>`],
  ["neural-network", "AI", ["ai", "network", "nodes", "deep learning", "layers", "graph"],
    `${node(4.5, 6)}${node(4.5, 18)}${node(12, 6)}${node(12, 18)}${node(19.5, 12)}${link(4.5, 6, 12, 6)}${link(4.5, 6, 12, 18)}${link(4.5, 18, 12, 6)}${link(4.5, 18, 12, 18)}${link(12, 6, 19.5, 12)}${link(12, 18, 19.5, 12)}`],
  ["ai-chip", "AI", ["ai", "processor", "cpu", "gpu", "hardware", "silicon"],
    `<rect x="6" y="6" width="12" height="12" rx="2.5"/><path d="M10 3v3M14 3v3M10 18v3M14 18v3M3 10h3M3 14h3M18 10h3M18 14h3"/><path d="${star(12, 12, 3.4)}"/>`],
  ["wand-sparkle", "AI", ["ai", "magic", "generate", "enhance", "auto"],
    `<path d="M4.5 19.5 14.2 9.8"/><path d="${star(17.5, 6.5, 3.6)}"/><path d="M6 3.5v3M4.5 5h3"/><path d="M19.5 15.5v3M18 17h3"/>`],
  ["robot", "AI", ["ai", "automation", "android", "machine", "bot"],
    `<rect x="6.5" y="6.5" width="11" height="7" rx="2.5"/><path d="M12 6.5V4.3"/><circle cx="12" cy="3.2" r="1.1"/><rect x="4.5" y="15.5" width="15" height="5.5" rx="2"/><path d="M12 13.5v2M9.5 18.2h5"/>${dot(9.8, 10, 1)}${dot(14.2, 10, 1)}`],
  ["magic-cursor", "AI", ["ai", "pointer", "click", "smart select", "mouse", "sparkle"],
    `<path d="M4 4 15.5 8.5l-5.2 1.8L8.5 15.5z"/><path d="${star(18, 17, 3)}"/><path d="M19 2.5v3.5M17.25 4.25h3.5"/>`],
  ["model", "AI", ["ai", "llm", "weights", "machine learning", "network", "checkpoint"],
    `<path d="M12 3 4.5 7.5v9L12 21l7.5-4.5v-9z"/><circle cx="12" cy="12" r="2.2"/><path d="M12 9.8V3M10.1 13.1 4.5 16.5M13.9 13.1l5.6 3.4"/>`],
  ["workflow", "AI", ["ai", "pipeline", "automation", "flow", "steps", "chain"],
    `<rect x="3" y="3.5" width="6" height="5" rx="1.5"/><rect x="15" y="3.5" width="6" height="5" rx="1.5"/><rect x="9" y="15.5" width="6" height="5" rx="1.5"/><path d="M6 8.5v1.5a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8.5M12 12v3.5"/>`],

  // ---- Essential interface ----
  ["help-circle", "Interface", ["question", "support", "faq", "hint", "help"],
    `${ring}<path d="M9.3 9.4a2.7 2.7 0 1 1 3.9 2.4c-.7.4-1.2 1-1.2 1.8"/>${dot(12, 16.8, 1)}`],
  ["info-circle", "Interface", ["information", "details", "about", "note"],
    `${ring}<path d="M12 11v5.5"/>${dot(12, 7.8, 1)}`],
  ["alert-triangle", "Interface", ["warning", "caution", "danger", "attention"],
    `<path d="M12 3.5 2.8 19.5a1 1 0 0 0 .9 1.5h16.6a1 1 0 0 0 .9-1.5z"/><path d="M12 9.5v4.5"/>${dot(12, 17.2, 1)}`],
  ["warning", "Interface", ["alert", "stop", "error", "problem", "caution"],
    `<path d="M8.6 3h6.8L21 8.6v6.8L15.4 21H8.6L3 15.4V8.6z"/><path d="M12 8v5"/>${dot(12, 16.3, 1)}`],
  ["eye", "Interface", ["view", "show", "visible", "preview", "watch"],
    `<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>`],
  ["eye-off", "Interface", ["hide", "hidden", "invisible", "private", "password"],
    `<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/><path d="M4.5 4.5l15 15"/>`],
  ["copy", "Actions", ["duplicate", "clone", "clipboard", "paste"],
    `<rect x="9" y="9" width="11.5" height="11.5" rx="2.5"/><path d="M5.5 15H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v.5"/>`],
  ["clipboard", "Actions", ["paste", "copy", "board", "tasks", "list"],
    `<rect x="5" y="4.5" width="14" height="16.5" rx="2.5"/><rect x="9" y="2.5" width="6" height="4" rx="1.5"/><path d="M9 12h6M9 16h4"/>`],
  ["undo", "Actions", ["back", "revert", "history", "rewind"],
    `<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>`],
  ["redo", "Actions", ["forward", "repeat", "history", "again"],
    `<path d="m15 14 5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>`],
  ["filter", "Interface", ["funnel", "refine", "narrow", "search"],
    `<path d="M3.5 5h17l-6.5 7.5V19l-4 2v-8.5z"/>`],
  ["sort", "Interface", ["order", "arrange", "rank", "up down"],
    `<path d="M8 20V4m0 0L4.5 7.5M8 4l3.5 3.5"/><path d="M16 4v16m0 0 3.5-3.5M16 20l-3.5-3.5"/>`],
  ["external-link", "Arrows", ["open", "new tab", "launch", "outside", "url"],
    `<path d="M13 4h7v7"/><path d="M20 4 11 13"/><path d="M18 14v4.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10"/>`],
  ["more-horizontal", "Interface", ["menu", "options", "dots", "ellipsis", "overflow"],
    `${dot(5, 12, 1.4)}${dot(12, 12, 1.4)}${dot(19, 12, 1.4)}`],
  ["more-vertical", "Interface", ["menu", "options", "dots", "ellipsis", "overflow"],
    `${dot(12, 5, 1.4)}${dot(12, 12, 1.4)}${dot(12, 19, 1.4)}`],
  ["command", "Developer", ["cmd", "shortcut", "mac", "key", "hotkey"],
    `<path d="M9 9h6v6H9z"/><path d="M9 9V6.5A2.5 2.5 0 1 0 6.5 9H9M15 9V6.5A2.5 2.5 0 1 1 17.5 9H15M9 15v2.5A2.5 2.5 0 1 1 6.5 15H9M15 15v2.5A2.5 2.5 0 1 0 17.5 15H15"/>`],
  ["keyboard", "Developer", ["type", "keys", "input", "shortcut", "typing"],
    `<rect x="2.5" y="5.5" width="19" height="13" rx="2.5"/>${dot(6.5, 9.5, 0.9)}${dot(10.2, 9.5, 0.9)}${dot(13.8, 9.5, 0.9)}${dot(17.5, 9.5, 0.9)}${dot(6.5, 12.7, 0.9)}${dot(10.2, 12.7, 0.9)}${dot(13.8, 12.7, 0.9)}${dot(17.5, 12.7, 0.9)}<path d="M8 15.8h8"/>`],
  ["calendar-days", "Interface", ["date", "schedule", "month", "agenda", "planner"],
    `<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M8 3v4M16 3v4M3.5 10h17"/><path d="M7.5 14h2M11 14h2M14.5 14h2M7.5 17.2h2M11 17.2h2"/>`],

  // ---- Business ----
  ["briefcase", "Business", ["work", "job", "career", "portfolio", "case", "office"],
    `<rect x="3" y="7.5" width="18" height="12.5" rx="2.5"/><path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5M3 13h18"/><path d="M12 11.5v3"/>`],
  ["building", "Business", ["office", "company", "tower", "organization", "city", "headquarters"],
    `<rect x="4.5" y="3" width="11" height="18" rx="1.5"/><path d="M15.5 9.5h3a1.5 1.5 0 0 1 1.5 1.5v10M2.5 21h19M8 7h4M8 10.5h4M8 14h4M8.5 21v-3h3v3"/>`],
  ["receipt", "Business", ["bill", "payment", "purchase", "proof", "paid", "expense"],
    `<path d="M5.5 3.5h13V21l-2.17-1.5-2.16 1.5L12 19.5 9.83 21l-2.16-1.5L5.5 21z"/><path d="M9 8h6M9 11.5h6M9 15h3"/>`],
  ["invoice", "Business", ["bill", "billing", "payment", "document", "amount due", "statement"],
    `<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8.5 7.5h4M8.5 11h2M13.5 11h2M8.5 14h2M13.5 14h2M8.5 17.5h7"/>`],
  ["calculator", "Business", ["math", "numbers", "accounting", "sum", "budget", "finance"],
    `<rect x="5" y="3" width="14" height="18" rx="2.5"/><rect x="8" y="6" width="8" height="3.5" rx="1"/>${dot(9, 13.2, 1)}${dot(12, 13.2, 1)}${dot(15, 13.2, 1)}${dot(9, 17, 1)}${dot(12, 17, 1)}${dot(15, 17, 1)}`],
  ["bank", "Business", ["finance", "money", "savings", "institution", "columns", "treasury"],
    `<path d="M3.5 9.5 12 4l8.5 5.5z"/><path d="M7.5 13v7.5M12 13v7.5M16.5 13v7.5M3.5 20.5h17"/>`],
  ["coins", "Business", ["money", "cash", "currency", "payment", "change", "finance"],
    `<circle cx="9" cy="9" r="5.5"/><path d="M9 6.8v4.4"/><path d="M14.47 9.6A5.5 5.5 0 1 1 10.03 14.4"/>`],
  ["project-timeline", "Business", ["gantt", "schedule", "plan", "roadmap", "project", "bars"],
    `<rect x="4" y="4.5" width="9" height="3.5" rx="1.2"/><rect x="8" y="10.5" width="10" height="3.5" rx="1.2"/><rect x="12" y="16.5" width="8" height="3.5" rx="1.2"/>`],
  ["kanban-board", "Business", ["board", "columns", "cards", "agile", "tasks", "workflow", "trello"],
    `<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M8 8v7M12 8v9.5M16 8v4"/>`],
  ["task-list", "Business", ["todo", "checklist", "to-do", "tasks", "done", "plan"],
    `<path d="m3.8 6.8 1.5 1.5L8 5.2M3.8 12.3l1.5 1.5L8 10.7M11.5 6.5H20M11.5 12H20M11.5 17.5H17"/><rect x="4" y="15.6" width="3.8" height="3.8" rx="1"/>`],
  ["milestone", "Business", ["flag", "goal", "target", "checkpoint", "launch", "deadline"],
    `<path d="M5.5 21.5V3.5"/><path d="M5.5 4.5h13l-3 4 3 4h-13"/>`],
  ["meeting", "Business", ["people", "conference", "discussion", "call", "team", "table"],
    `<circle cx="7" cy="7.5" r="2.3"/><path d="M3 15c0-2.4 1.8-4 4-4s4 1.6 4 4"/><circle cx="17" cy="7.5" r="2.3"/><path d="M13 15c0-2.4 1.8-4 4-4s4 1.6 4 4"/><path d="M3 18.5h18M5.5 18.5V21M18.5 18.5V21"/>`],
  ["presentation", "Business", ["slides", "pitch", "deck", "talk", "screen", "board", "keynote"],
    `<rect x="3" y="4" width="18" height="11" rx="2"/><path d="m6.5 11.5 3.5-3.5 2.5 2.5 5-3.5M12 15v2.5M7.5 21l4.5-3.5 4.5 3.5"/>`],
  ["contract", "Business", ["agreement", "deal", "legal", "document", "sign", "terms"],
    `<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8.5 7.5h7M8.5 10.5h7M8.5 13.5h3"/><path d="M8.5 18c1-2 2-2 2.5-.5s1.4 1 2.2-.2c.5-.7 1.2-.7 2 .2"/>`],
  ["signature", "Business", ["sign", "autograph", "handwriting", "approve", "name", "ink"],
    `<path d="M3 20h18"/><path d="M4 16c1.4-3.8 2.7-6.5 3.9-6.5 1 0 .6 3.2 0 4.8 1.6-2.4 3-3.4 3.8-2.6.6.7-.2 2.4.8 2.2 1.2-.2 1.6-1.9 3.4-1.9 1 0 1.4.8 2.1.8"/>`],
  ["fingerprint", "Account", ["biometric", "touch id", "identity", "login", "security", "unlock"],
    `<path d="M3.8 10.2a8.2 8.2 0 0 1 16.4 0v2.3"/><path d="M7 20c-.4-1.5-.6-3.2-.6-5v-4.3a5.6 5.6 0 0 1 11.2 0V13"/><path d="M10.2 21c-.3-1.8-.4-3.4-.4-5.4v-4.9a2.2 2.2 0 0 1 4.4 0v3.8c0 1.8.3 3.2.7 4.7"/><path d="M3.9 15c.2 1.8.6 3.2 1.4 4.6M20.1 15.5c-.2 2-.6 3.3-1.2 4.5"/>`],

  // ---- Essentials added in 0.3 ----
  ["x", "Actions", ["close", "cancel", "dismiss", "remove", "delete", "clear", "cross"],
    `<path d="m6 6 12 12M18 6 6 18"/>`, ["close"]],
  ["plus", "Actions", ["add", "new", "create", "more", "increase"],
    `<path d="M12 5v14M5 12h14"/>`],
  ["minus", "Actions", ["remove", "subtract", "less", "decrease", "collapse"],
    `<path d="M5 12h14"/>`],
  ["edit", "Actions", ["write", "modify", "change", "pen", "compose", "rename"],
    `<path d="M11 4.5H6.5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V13"/><path d="M19.2 3.6a2.1 2.1 0 0 1 3 3L12.3 16.5l-3.8 1 1-3.8z"/>`],
  ["save", "Actions", ["floppy", "disk", "store", "keep", "download"],
    `<path d="M6 3.5h10.2l4.3 4.3V18a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18V6A2.5 2.5 0 0 1 6 3.5z"/><path d="M7.5 3.5v5h7.5v-5M7.5 20.5v-6.5h9v6.5"/>`],
  ["print", "Actions", ["printer", "paper", "document", "output"],
    `<path d="M6.5 8.5V3.5h11v5"/><path d="M6.5 17H5a2 2 0 0 1-2-2v-4.5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2V15a2 2 0 0 1-2 2h-1.5"/><rect x="6.5" y="14" width="11" height="6.5" rx="1"/>${dot(17.3, 11.7, 0.9)}`],
  ["play", "Media", ["start", "run", "resume", "video", "audio", "triangle"],
    `<path d="M7 4.5v15l12-7.5z"/>`],
  ["pause", "Media", ["hold", "stop", "wait", "break"],
    `<rect x="6" y="4.5" width="4" height="15" rx="1.2"/><rect x="14" y="4.5" width="4" height="15" rx="1.2"/>`],
  ["volume", "Media", ["sound", "speaker", "audio", "loud", "unmute"],
    `<path d="M4 9.5v5h3.5l5 4.5V5l-5 4.5z"/><path d="M16 9a4.2 4.2 0 0 1 0 6M18.8 6.5a8 8 0 0 1 0 11"/>`],
  ["mute", "Media", ["silent", "speaker", "sound off", "audio off", "volume off", "quiet"],
    `<path d="M4 9.5v5h3.5l5 4.5V5l-5 4.5z"/><path d="m16.5 9.5 5 5m0-5-5 5"/>`],
  ["music", "Media", ["note", "song", "audio", "melody", "playlist"],
    `<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>`],
  ["headphones", "Media", ["audio", "listen", "music", "podcast", "support"],
    `<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4.5" height="6.5" rx="2"/><rect x="16.5" y="14" width="4.5" height="6.5" rx="2"/>`],
  ["film", "Media", ["movie", "cinema", "video", "reel", "strip"],
    `<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M7.5 4v16M16.5 4v16M3 9h4.5M3 15h4.5M16.5 9H21M16.5 15H21"/>`],
  ["camera", "Media", ["photo", "picture", "snapshot", "capture", "lens"],
    `<path d="M4 8h3l1.5-2.5h7L17 8h3a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 20 20H4a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 4 8z"/><circle cx="12" cy="13.5" r="3.5"/>`],
  ["mic", "Media", ["microphone", "record", "voice", "audio", "speak", "podcast"],
    `<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M9 21h6"/>`],
  ["clock", "Interface", ["time", "hour", "watch", "schedule", "late"],
    `${ring}<path d="M12 7v5l3.2 2"/>`],
  ["timer", "Interface", ["stopwatch", "countdown", "duration", "speed", "time"],
    `<circle cx="12" cy="13.5" r="7.5"/><path d="M10 3h4M12 3v3M12 10v3.5l2.2 1.5M18.6 6.9l1.4-1.4"/>`],
  ["loading", "Interface", ["progress", "wait", "busy", "circle", "loader"],
    `<path d="M12 3a9 9 0 1 0 9 9"/>`],
  ["spinner", "Interface", ["progress", "wait", "busy", "loader", "rays", "processing"],
    `${[1, 0.85, 0.7, 0.55, 0.45, 0.35, 0.28, 0.2].map((op, k) => ray(-90 + k * 45, 5.2, 9, op)).join("")}`],
  ["sun", "Interface", ["light", "day", "bright", "theme", "weather", "mode"],
    `<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"/>`],
  ["moon", "Interface", ["dark", "night", "theme", "sleep", "mode"],
    `<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>`],
  ["globe", "Interface", ["world", "web", "internet", "language", "earth", "international"],
    `${ring}<path d="M3 12h18"/><path d="M12 3c2.6 2.4 4 5.6 4 9s-1.4 6.6-4 9c-2.6-2.4-4-5.6-4-9s1.4-6.6 4-9z"/>`],
  ["sidebar", "Interface", ["menu", "navigation", "layout", "panel", "drawer"],
    `<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M9.5 4v16M5.5 8.5h1.5M5.5 11.5h1.5M5.5 14.5h1.5"/>`],
  ["panel-left", "Interface", ["layout", "split", "sidebar", "column", "window"],
    `<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M9.5 4v16"/>`],
  ["panel-right", "Interface", ["layout", "split", "sidebar", "column", "window", "inspector"],
    `<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M14.5 4v16"/>`],
  ["maximize", "Interface", ["expand", "enlarge", "grow", "bigger", "diagonal"],
    `<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>`],
  ["minimize", "Interface", ["shrink", "reduce", "smaller", "collapse", "diagonal"],
    `<path d="M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7"/>`],
  ["fullscreen", "Interface", ["expand", "screen", "enlarge", "corners", "zoom"],
    `<path d="M3 8.5V3h5.5M15.5 3H21v5.5M21 15.5V21h-5.5M8.5 21H3v-5.5"/>`],
  ["wifi", "Interface", ["wireless", "network", "signal", "internet", "connection"],
    `<path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.6 16a5 5 0 0 1 6.8 0"/>${dot(12, 19.5, 1.2)}`],
  ["battery", "Interface", ["power", "charge", "energy", "level", "device"],
    `<rect x="2.5" y="7" width="17" height="10" rx="2.5"/><path d="M22 10.5v3M6 10.5v3M9.5 10.5v3M13 10.5v3"/>`],
  ["calendar-check", "Interface", ["date", "booked", "done", "confirmed", "schedule", "event"],
    `<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M8 3v4M16 3v4M3.5 10h17"/><path d="m8.8 15.2 2.2 2.2 4.2-4.4"/>`],
  ["phone", "Communication", ["call", "telephone", "mobile", "contact", "handset"],
    `<path d="M5 4h3.5l1.8 4.5L8 10a11.5 11.5 0 0 0 6 6l1.5-2.3 4.5 1.8V19a2 2 0 0 1-2 2C9.9 21 3 14.1 3 6a2 2 0 0 1 2-2z"/>`],
  ["reply", "Communication", ["answer", "respond", "back", "email", "message"],
    `<path d="M9.5 7 4.5 12l5 5"/><path d="M4.5 12h9a6 6 0 0 1 6 6v1.5"/>`],
  ["forward", "Communication", ["send", "share", "pass on", "email", "message"],
    `<path d="m14.5 7 5 5-5 5"/><path d="M19.5 12h-9a6 6 0 0 0-6 6v1.5"/>`],
  ["thumbs-up", "Communication", ["like", "approve", "good", "agree", "vote", "yes"],
    `<path d="M7.5 10.5V20H4.5a1 1 0 0 1-1-1v-7.5a1 1 0 0 1 1-1z"/><path d="M7.5 10.5 11 4a2.2 2.2 0 0 1 2.2 2.2v3.3h5.2a2 2 0 0 1 2 2.3l-1.1 6.6a2 2 0 0 1-2 1.6H7.5"/>`],
  ["thumbs-down", "Communication", ["dislike", "reject", "bad", "disagree", "vote", "no"],
    `<path d="M7.5 13.5V4H4.5a1 1 0 0 0-1 1v7.5a1 1 0 0 0 1 1z"/><path d="M7.5 13.5 11 20a2.2 2.2 0 0 0 2.2-2.2v-3.3h5.2a2 2 0 0 0 2-2.3l-1.1-6.6a2 2 0 0 0-2-1.6H7.5"/>`],
  ["file", "Files", ["document", "page", "blank", "paper", "new"],
    `<path d="M14 3H7.5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V7.5z"/><path d="M14 3v3.5a1 1 0 0 0 1 1h3.5"/>`],
  ["file-plus", "Files", ["new file", "add", "create", "document", "upload"],
    `<path d="M14 3H7.5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V7.5z"/><path d="M14 3v3.5a1 1 0 0 0 1 1h3.5"/><path d="M12 11.5v6M9 14.5h6"/>`],
  ["upload", "Files", ["send", "import", "put", "share", "tray"],
    `<path d="M12 15V4m0 0L8 8m4-4 4 4"/><path d="M4.5 16v3.5h15V16"/>`],
  ["cart", "Commerce", ["shopping", "basket", "buy", "checkout", "store", "trolley"],
    `<path d="M3 4h2.4l2.1 10.4a1.5 1.5 0 0 0 1.5 1.2h8a1.5 1.5 0 0 0 1.5-1.1L20.5 8H6.2"/>${dot(9.5, 19.8, 1.3)}${dot(17, 19.8, 1.3)}`],
  ["shopping-bag", "Commerce", ["bag", "buy", "store", "purchase", "retail", "shop"],
    `<path d="M5.5 8h13l1 11.5a1.5 1.5 0 0 1-1.5 1.5H6a1.5 1.5 0 0 1-1.5-1.5z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>`],
  ["credit-card", "Commerce", ["payment", "card", "bank", "checkout", "billing", "money"],
    `<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19M6.5 15h4"/>`],
  ["gift", "Commerce", ["present", "reward", "bonus", "birthday", "surprise", "box"],
    `<rect x="3.5" y="9" width="17" height="4" rx="1"/><path d="M5 13v6.5A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V13M12 9v12"/><path d="M12 9C10 9 7.5 8 7.5 6.2 7.5 4.9 8.6 4 9.8 4 11 4 12 6 12 9zM12 9c2 0 4.5-1 4.5-2.8C16.5 4.9 15.4 4 14.2 4 13 4 12 6 12 9z"/>`],
  ["tag", "Commerce", ["price", "label", "sale", "category", "badge", "discount"],
    `<path d="M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7a1 1 0 0 1 .7.3l8.1 8.1a1 1 0 0 1 0 1.4l-7.7 7.7a1 1 0 0 1-1.4 0L3.8 12.9a1 1 0 0 1-.3-.7z"/>${dot(8, 8, 1.3)}`],
  ["percent", "Commerce", ["discount", "sale", "offer", "rate", "deal", "tax"],
    `<path d="M18.5 5.5 5.5 18.5"/><circle cx="7" cy="7" r="2.3"/><circle cx="17" cy="17" r="2.3"/>`],

  // ---- Added in 0.4.0 ----
  // ---- Wellness ----
  ["bed", "Wellness", ["sleep", "bedroom", "rest", "hotel", "night"],
    `<path d="M3.5 4.5V20M3.5 16.5h17V20"/><rect x="6" y="9.5" width="4.5" height="3.5" rx="1.75"/><path d="M13 16.5v-4.5a2 2 0 0 1 2-2h3.5a2 2 0 0 1 2 2v4.5"/>`],
  ["bed-double", "Wellness", ["bedroom", "hotel", "sleep", "two guests", "rest"],
    `<path d="M5.5 11.5V7a2.5 2.5 0 0 1 2.5-2.5h8A2.5 2.5 0 0 1 18.5 7v4.5"/><rect x="3" y="11.5" width="18" height="6" rx="2"/><path d="M5.5 20v-2.5M18.5 20v-2.5M12 11.5V8"/><path d="M8 8.2h2.5M13.5 8.2H16"/>`],
  ["sleep", "Wellness", ["zzz", "rest", "nap", "night", "dream", "tired"],
    `<circle cx="10.5" cy="13.5" r="8"/><path d="M7 13q1.25 1.4 2.5 0M11.5 13q1.25 1.4 2.5 0M9.5 17.2h2.2"/><path d="M16.5 3h3.6l-3.6 4h3.6"/>`],
  ["moon-zzz", "Wellness", ["night", "sleep", "zzz", "bedtime", "dream", "dark"],
    `<path d="M17.3 16.1A6.8 6.8 0 0 1 8.4 7.2 6.8 6.8 0 1 0 17.3 16.1z"/><path d="M14 3.5h3.5L14 7.5h3.5M18.5 10.5h2.5L18.5 13.5h2.5"/>`],
  ["alarm", "Wellness", ["clock", "wake", "morning", "timer", "ring"],
    `<circle cx="12" cy="13" r="7.5"/><path d="M12 9.2v4l2.4 1.6M3.5 6.5 6.8 3.5M20.5 6.5l-3.3-3"/>`],
  ["alarm-snooze", "Wellness", ["snooze", "sleep in", "clock", "wake", "delay", "zzz"],
    `<circle cx="12" cy="13" r="7.5"/><path d="M9.8 10.8h4.4l-4.4 4.8h4.4M3.5 6.5 6.8 3.5M20.5 6.5l-3.3-3"/>`],
  ["sunrise", "Wellness", ["morning", "dawn", "sun", "day", "start", "wake"],
    `<path d="M3 19h18M7 19a5 5 0 0 1 10 0"/><path d="M12 3.5v5M9.5 6 12 3.5 14.5 6M5.8 12.8l1.2 1.2M18.2 12.8 17 14M2.5 16h1.8M19.7 16h1.8"/>`],
  ["sunset", "Wellness", ["evening", "dusk", "sun", "night", "end", "golden hour"],
    `<path d="M3 19h18M7 19a5 5 0 0 1 10 0"/><path d="M12 8.5v-5M9.5 6 12 8.5 14.5 6M5.8 12.8l1.2 1.2M18.2 12.8 17 14M2.5 16h1.8M19.7 16h1.8"/>`],
  ["yoga", "Wellness", ["stretch", "pose", "fitness", "balance", "tree pose", "exercise"],
    `<circle cx="12" cy="4.6" r="1.9"/><path d="M12 8.5v7M12 10 7.5 6.8M12 10l4.5-3.2"/><path d="M12 15.5V21M12 16l4.3 1.3-3.8 2.2"/>`],
  ["meditation", "Wellness", ["calm", "mindfulness", "zen", "lotus", "relax", "breathe"],
    `<circle cx="12" cy="5.5" r="2.2"/><path d="M12 9.5v4.5M12 10.5c-2.7 0-4.7 1.6-5.7 4.5M12 10.5c2.7 0 4.7 1.6 5.7 4.5"/><path d="M4.5 20c0-2 3.4-3.6 7.5-3.6s7.5 1.6 7.5 3.6z"/>`],
  ["heart-pulse", "Wellness", ["health", "heartbeat", "cardio", "medical", "ecg", "vitals"],
    `<path d="M12 20.5C7 17 3.5 13.8 3.5 9.8A4.3 4.3 0 0 1 12 8a4.3 4.3 0 0 1 8.5 1.8c0 4-3.5 7.2-8.5 10.7z"/><path d="M6.5 12.5H9l1.4-2.4 2.4 4.8 1.5-2.4h2.2"/>`],
  ["activity", "Wellness", ["pulse", "heartbeat", "fitness", "monitor", "vitals", "stats"],
    `<path d="M3 12h4l2.5-7 5 14 2.5-7H21"/>`],
  ["droplet", "Wellness", ["water", "drop", "hydration", "liquid", "rain", "tear"],
    `<path d="M12 3.5C9 7 6 10 6 14a6 6 0 0 0 12 0c0-4-3-7-6-10.5z"/><path d="M9.6 15a2.7 2.7 0 0 0 2.4 2.5"/>`],
  ["leaf", "Wellness", ["nature", "eco", "green", "organic", "plant", "natural"],
    `<path d="M5 19.5C4.5 11 9.5 4.5 20 4c.5 10-5.5 16-15 15.5z"/><path d="M5 19.5 13.5 11"/>`],
  ["plant", "Wellness", ["sprout", "grow", "seedling", "garden", "growth", "nature"],
    `<path d="M12 21v-9"/><path d="M12 14.5C8 14.5 5.5 12 5.5 8.5c3.5 0 6.5 2 6.5 6z"/><path d="M12 11.5c0-4 2.5-6.5 6.5-6.5 0 4-2.5 6.5-6.5 6.5z"/><path d="M8.5 21h7"/>`],

  // ---- Rewards ----
  ["sparkle", "Rewards", ["shine", "new", "magic", "star", "twinkle", "glitter"],
    `<path d="${star(12, 12, 9.5)}"/>`],
  ["stars", "Rewards", ["rating", "favorite", "review", "shine", "top", "featured"],
    `<path d="${star5(9.5, 13.5, 7.2, 3.4)}"/><path d="${star(19, 5.5, 2.8)}"/>${dot(19.5, 15.5, 1)}`],
  ["crown", "Rewards", ["king", "queen", "royal", "premium", "pro", "vip", "winner"],
    `<path d="M4.2 17.5 3.5 8l4.8 4.2L12 5.5l3.7 6.7L20.5 8l-.7 9.5z"/><path d="M4.5 20.5h15"/>`],
  ["diamond", "Rewards", ["jewel", "premium", "luxury", "gem", "pro", "value"],
    `<path d="M7 4h10l4 5-9 11L3 9z"/><path d="M3 9h18M9.5 4 8 9l4 11 4-11-1.5-5"/>`],
  ["gem", "Rewards", ["jewel", "crystal", "gemstone", "treasure", "rare", "premium"],
    `<path d="M12 3.2 20.3 12 12 20.8 3.7 12z"/><path d="M3.7 12h16.6M12 3.2 9 12l3 8.8 3-8.8z"/>`],
  ["badge", "Rewards", ["seal", "label", "tag", "rank", "level", "emblem"],
    `<path d="${seal(12, 12, 8.6, 8, 0.9)}"/><path d="${star5(12, 12.3, 3.6, 1.7)}"/>`],
  ["verified", "Rewards", ["check", "approved", "trusted", "authentic", "seal", "blue tick"],
    `<path d="${seal(12, 12, 8.6, 8, 0.9)}"/><path d="m8.6 12.2 2.4 2.4 4.4-4.6"/>`],
  ["award", "Rewards", ["medal", "prize", "ribbon", "achievement", "winner", "honor"],
    `<circle cx="12" cy="9.5" r="5.8"/><path d="m8.7 14.3-1.7 7 5-2.6 5 2.6-1.7-7"/>${dot(12, 9.5, 1.2)}`],
  ["trophy", "Rewards", ["winner", "cup", "champion", "prize", "success", "goal"],
    `<path d="M7.5 4h9v5.5a4.5 4.5 0 0 1-9 0z"/><path d="M7.5 6.2H5a1 1 0 0 0-1 1v.3a3.5 3.5 0 0 0 3.7 3.5M16.5 6.2H19a1 1 0 0 1 1 1v.3a3.5 3.5 0 0 1-3.7 3.5"/><path d="M12 14v4M8.5 20.5h7M9.5 18h5"/>`],
  ["target", "Rewards", ["goal", "aim", "focus", "bullseye", "objective", "precision"],
    `${ring}<circle cx="12" cy="12" r="5"/>${dot(12, 12, 1.3)}`],
  ["flag", "Rewards", ["milestone", "finish", "report", "banner", "goal", "mark"],
    `<path d="M5.5 21V3.5"/><path d="M5.5 4.5h13.5l-3 4.3 3 4.2H5.5"/>`],
  ["rocket", "Rewards", ["launch", "startup", "boost", "speed", "space", "deploy"],
    `<path d="M12 2.5c3.5 2.5 5 6 5 9.5l-2 3.5H9L7 12c0-3.5 1.5-7 5-9.5z"/><circle cx="12" cy="9" r="1.6"/><path d="M7 12.5 4.5 16l3 .5M17 12.5l2.5 3.5-3 .5M10.5 18.5 12 21l1.5-2.5"/>`],
  ["lightning", "Rewards", ["storm", "thunder", "weather", "power", "strike", "cloud"],
    `<path d="M16.5 15.5h.5a4 4 0 0 0 .6-7.95A5.6 5.6 0 0 0 7 9.2a4.2 4.2 0 0 0-.3 8.3"/><path d="m12.5 11-2.5 4.5h4l-2.5 4.5"/>`],
  ["bolt", "Rewards", ["power", "energy", "fast", "charge", "flash", "electric"],
    `${ring}<path d="M12.8 6.5 8.5 12.7h3.3l-.6 4.8 4.3-6.2h-3.3z"/>`],

  // ---- Arrows ----
  ["arrow-left", "Arrows", ["back", "previous", "return", "west", "direction"],
    `<path d="M20 12H4M10 6l-6 6 6 6"/>`],
  ["arrow-right", "Arrows", ["next", "forward", "continue", "east", "direction"],
    `<path d="M4 12h16M14 6l6 6-6 6"/>`],
  ["arrow-up", "Arrows", ["top", "increase", "north", "direction", "rise"],
    `<path d="M12 20V4M6 10l6-6 6 6"/>`],
  ["arrow-down", "Arrows", ["bottom", "decrease", "south", "direction", "drop"],
    `<path d="M12 4v16M6 14l6 6 6-6"/>`],
  ["external", "Arrows", ["open", "new window", "launch", "browser", "tab", "outside"],
    `<path d="M20.5 12.5v4a3 3 0 0 1-3 3h-11a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3h4"/><path d="M14 3.5h6.5V10M20.5 3.5 11 13"/>`],

  // ---- Interface / Actions / Communication ----
  ["check", "Actions", ["done", "tick", "yes", "confirm", "complete", "success"],
    `<path d="m4.5 12.5 5 5 10-11"/>`],
  ["info", "Interface", ["information", "about", "details", "note", "help", "tip"],
    `<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><path d="M12 11v5.2"/>${dot(12, 7.9, 1)}`],
  ["alert", "Interface", ["warning", "attention", "important", "notice", "problem", "error"],
    `<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><path d="M12 7.5v5.2"/>${dot(12, 16.2, 1)}`],
  ["link-2", "Communication", ["chain", "url", "connect", "attach", "join", "hyperlink"],
    `<path d="M10 7.5H7.5a4.5 4.5 0 0 0 0 9H10M14 7.5h2.5a4.5 4.5 0 0 1 0 9H14M8.5 12h7"/>`],
  ["copy-2", "Actions", ["duplicate", "clone", "pages", "paste", "documents", "stack"],
    `<rect x="8" y="8.5" width="13" height="12.5" rx="2.5"/><path d="M5.5 15.5H5.2a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2H13a2 2 0 0 1 2 2v.5"/><path d="M11.5 13.2h6M11.5 16.8h3.5"/>`],
  ["trash-2", "Actions", ["delete", "remove", "bin", "discard", "garbage", "erase"],
    `<path d="M3.5 6.5h17M9 6.5V5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5v1.5"/><path d="M5.5 6.5l.9 12.2a2 2 0 0 0 2 1.8h7.2a2 2 0 0 0 2-1.8l.9-12.2"/><path d="m10 11 4 5.5M14 11l-4 5.5"/>`],
  ["edit-2", "Actions", ["pen", "write", "modify", "sign", "compose", "rename"],
    `<path d="M15.2 4.3a2.1 2.1 0 0 1 3 0l1.5 1.5a2.1 2.1 0 0 1 0 3L8.8 19.7 4 20.5l.8-4.8z"/><path d="m13.2 6.3 4.5 4.5M13 20.5h7.5"/>`],

  // ---- AI ----
  ["prompt", "AI", ["input", "ask", "command", "chat", "instruction", "terminal"],
    `<path d="M12 5H6.5A3.5 3.5 0 0 0 3 8.5v7A3.5 3.5 0 0 0 6.5 19h11a3.5 3.5 0 0 0 3.5-3.5V12"/><path d="m7.5 10.5 3 2.5-3 2.5M12.5 16h4"/><path d="${star(18, 6.2, 3.7)}"/>`],
  ["token", "AI", ["llm", "text", "chunk", "word", "context", "usage"],
    `<rect x="3" y="4.5" width="10" height="5.5" rx="2.2"/><rect x="15" y="4.5" width="6" height="5.5" rx="2.2"/><rect x="3" y="13.5" width="6" height="5.5" rx="2.2"/><rect x="11" y="13.5" width="10" height="5.5" rx="2.2"/>`],
  ["agent", "AI", ["assistant", "autonomous", "ai", "helper", "copilot", "user"],
    `<circle cx="10" cy="9" r="3.4"/><path d="M3.5 20.5c0-3.8 2.8-6 6.5-6s6.5 2.2 6.5 6z"/><path d="${star(18.7, 5.8, 3)}"/>`],
  ["chat-ai", "AI", ["assistant", "message", "conversation", "bot", "reply", "sparkle"],
    `<path d="M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-8l-4 3.5V17H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><path d="${star(12, 10.5, 3.3)}"/>`],
  ["generate", "AI", ["create", "magic", "auto", "make", "ai", "sparkle"],
    `<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><path d="${star(12, 12, 5)}"/>`],
  ["image-ai", "AI", ["picture", "generate", "art", "photo", "diffusion", "sparkle"],
    `<path d="M11 5H5.5A2.5 2.5 0 0 0 3 7.5v11A2.5 2.5 0 0 0 5.5 21h11a2.5 2.5 0 0 0 2.5-2.5V13"/><path d="m3.5 18 4.5-4.5 3.5 3.5 2.5-2.5L19 17"/><path d="${star(17.5, 6.5, 3.8)}"/>`],
  ["voice-ai", "AI", ["speech", "mic", "assistant", "audio", "talk", "sparkle"],
    `<rect x="7" y="3" width="7" height="11.5" rx="3.5"/><path d="M4 11.5a6.5 6.5 0 0 0 13 0M10.5 18v3M7.5 21h6"/><path d="${star(19, 6.5, 3.2)}"/>`],

  // ---- Data / Developer ----
  ["database", "Data", ["storage", "sql", "data", "table", "records", "backend"],
    `<path d="M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>`],
  ["server", "Developer", ["hosting", "rack", "backend", "infrastructure", "machine", "cloud"],
    `<rect x="3" y="4" width="18" height="7" rx="2.5"/><rect x="3" y="13" width="18" height="7" rx="2.5"/>${dot(7, 7.5, 1)}${dot(7, 16.5, 1)}<path d="M11.5 7.5H17M11.5 16.5H17"/>`],
  ["api", "Developer", ["endpoint", "rest", "integration", "interface", "json", "connect"],
    `<path d="M8.5 4.5C6.7 4.5 6.5 5.7 6.5 7.3v2c0 1.5-.8 2.7-2.5 2.7 1.7 0 2.5 1.2 2.5 2.7v2c0 1.6.2 2.8 2 2.8M15.5 4.5c1.8 0 2 1.2 2 2.8v2c0 1.5.8 2.7 2.5 2.7-1.7 0-2.5 1.2-2.5 2.7v2c0 1.6-.2 2.8-2 2.8"/>${dot(10.5, 12, 1)}${dot(13.5, 12, 1)}`],
];

export const categories = [
  "AI", "Business", "Commerce", "Communication", "Files", "Data", "Media", "Account",
  "Developer", "Interface", "Actions", "Arrows", "Design", "Wellness", "Rewards",
];

export const icons = defs.map(([name, category, tags, body, aliases = []]) => ({ name, category, tags, body, aliases }));
