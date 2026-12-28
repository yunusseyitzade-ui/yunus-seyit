/**
 * Projeler ve beceriler. Metinleri js/i18n.js içindedir.
 * Yalnızca gerçek çalışmaları ekleyin.
 */
window.YS_DATA = {
  PROJECTS: [
    { id: "jarvis", name: "JARVIS", image: "assets/projects/jarvis.svg", tech: ["Python", "Local AI Model"], screenshots: [], github: "", demo: "" },
    { id: "user-manager", name: "User Manager", image: "assets/projects/user-manager.svg", tech: ["Python"], screenshots: [], github: "", demo: "" },
    { id: "vibematch", name: "VibeMatch", image: "assets/projects/vibematch.svg", tech: [], screenshots: [], github: "", demo: "" },
    { id: "portfolio", name: "Portfolio", image: "assets/projects/portfolio.svg", tech: ["HTML", "CSS", "JavaScript", "Git", "GitHub"], screenshots: [], github: "", demo: "" }
  ],

  // level: "active" | "learning" | "" (seviye belirtilmez)
  SKILLS: [
    { name: "Python", badge: "Py", level: "active" },
    { name: "JavaScript", badge: "JS", level: "active" },
    { name: "HTML", badge: "<>", level: "active" },
    { name: "CSS", badge: "{}", level: "active" },
    { name: "Flask", badge: "Fl", level: "learning" },
    { name: "SQL", badge: "SQL", level: "active" },
    { name: "SQLite", badge: "SQ", level: "active" },
    { name: "Git", badge: "Gt", level: "active" },
    { name: "GitHub", badge: "GH", level: "active" },
    { name: "Docker", badge: "Dk", level: "" }
  ],
  LEARNING: ["TypeScript", "React", "Node.js", "PostgreSQL"],

  // Gerçek bilgiler geldikçe doldurun. Boş listeler "yakında paylaşılacak" görünür.
  CYBER: { tools: [], labs: [], projects: [] }
};
