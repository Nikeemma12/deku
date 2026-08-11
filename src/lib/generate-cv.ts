import jsPDF from "jspdf";

// Colors matching site design tokens
const FOREST: [number, number, number] = [13, 59, 46];
const EMERALD: [number, number, number] = [46, 139, 87];
const ACCENT: [number, number, number] = [245, 158, 11];
const INK: [number, number, number] = [30, 41, 39];
const MUTED: [number, number, number] = [110, 120, 118];
const LINE: [number, number, number] = [220, 225, 222];
const SIDEBAR_BG: [number, number, number] = [13, 59, 46];
const SIDEBAR_INK: [number, number, number] = [248, 250, 252];
const SIDEBAR_MUTED: [number, number, number] = [186, 208, 199];

export function generateCV() {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();

  // ---------- Sidebar ----------
  const sbW = 200;
  doc.setFillColor(...SIDEBAR_BG);
  doc.rect(0, 0, sbW, pageH, "F");

  // Accent bar
  doc.setFillColor(...ACCENT);
  doc.rect(0, 0, sbW, 6, "F");

  let sy = 60;
  const sx = 24;
  const sw = sbW - sx * 2;

  // Name
  doc.setTextColor(...SIDEBAR_INK);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text("Oluwatoni", sx, sy);
  sy += 22;
  doc.text("Ogunbanjo", sx, sy);
  sy += 14;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(...ACCENT);
  doc.text("CLIMATE JOURNALIST", sx, sy);
  sy += 24;

  // Divider
  doc.setDrawColor(255, 255, 255);
  doc.setLineWidth(0.4);
  doc.line(sx, sy, sx + sw, sy);
  sy += 20;

  const sbHeading = (t: string) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(...ACCENT);
    doc.text(t.toUpperCase(), sx, sy);
    sy += 14;
  };
  const sbLine = (t: string, bold = false) => {
    doc.setFont("helvetica", bold ? "bold" : "normal");
    doc.setFontSize(9);
    doc.setTextColor(...SIDEBAR_INK);
    const lines = doc.splitTextToSize(t, sw);
    doc.text(lines, sx, sy);
    sy += lines.length * 12;
  };
  const sbMuted = (t: string) => {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(...SIDEBAR_MUTED);
    const lines = doc.splitTextToSize(t, sw);
    doc.text(lines, sx, sy);
    sy += lines.length * 11;
  };

  sbHeading("Contact");
  sbLine("Abuja, Nigeria");
  sy += 4;
  sbLine("Oluwatoni@thegreengrowth.org");
  sy += 4;
  sbLine("+234 906 199 3543");
  sy += 4;
  sbLine("linkedin.com/in/toni-ogunbanjo");
  sy += 18;

  sbHeading("Core Skills");
  const skills = [
    ["Climate Journalism", 95],
    ["Documentary Production", 90],
    ["Climate Policy", 95],
    ["Storytelling", 98],
    ["On-camera Presenting", 92],
  ] as const;
  skills.forEach(([label, val]) => {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(...SIDEBAR_INK);
    doc.text(label, sx, sy);
    sy += 8;
    // bar bg
    doc.setFillColor(30, 80, 65);
    doc.rect(sx, sy, sw, 3, "F");
    doc.setFillColor(...ACCENT);
    doc.rect(sx, sy, (sw * val) / 100, 3, "F");
    sy += 14;
  });

  sy += 8;
  sbHeading("Languages");
  sbLine("English — Native");
  sy += 2;
  sbLine("Yoruba — Fluent");
  sy += 18;

  sbHeading("Education");
  sbLine("B.Sc. International Law", true);
  sbLine("& Diplomacy", true);
  sbMuted("Babcock University");
  sbMuted("Second Class Upper Division");

  // ---------- Main column ----------
  const mx = sbW + 32;
  const mw = pageW - mx - 40;
  let my = 60;

  // Header
  doc.setFont("helvetica", "bold");
  doc.setFontSize(24);
  doc.setTextColor(...FOREST);
  doc.text("Climate policy, told as story.", mx, my);
  my += 8;
  doc.setDrawColor(...ACCENT);
  doc.setLineWidth(2);
  doc.line(mx, my, mx + 40, my);
  my += 22;

  // Profile
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(...INK);
  const profile =
    "Climate journalist and documentary producer focused on environmental governance, " +
    "adaptation, energy transition and policy reporting. Translating complex climate " +
    "negotiations into stories people can act on — with remote coverage of COP29 and COP30.";
  const pLines = doc.splitTextToSize(profile, mw);
  doc.text(pLines, mx, my);
  my += pLines.length * 12 + 14;

  const sectionHeader = (t: string) => {
    if (my > pageH - 90) {
      doc.addPage();
      my = 60;
    }
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(...EMERALD);
    doc.text(t.toUpperCase(), mx, my);
    my += 4;
    doc.setDrawColor(...LINE);
    doc.setLineWidth(0.6);
    doc.line(mx, my + 2, mx + mw, my + 2);
    my += 16;
  };

  const experience = [
    {
      period: "Oct 2024 — Present",
      title: "Lead Environmental Journalist / TV Host",
      org: "Green Growth TV, Abuja",
      body:
        "Lead editorial development on climate, environment and sustainable development programming. " +
        "Host of Policy on the Go and Green Footprints. Remote coverage of COP29 and COP30.",
    },
    {
      period: "Jan 2025 — Nov 2025",
      title: "Nigeria Focal Point",
      org: "Global Climate Adaptation Youth Network",
      body:
        "Facilitated youth engagement on climate adaptation and organised a 2-day youth climate adaptation event.",
    },
    {
      period: "Nov 2023 — Oct 2024",
      title: "Reporter Intern",
      org: "Channels Television, Abuja",
      body:
        "Researched and produced news stories across governance, development and public policy. " +
        "Supported field reporting and live broadcasts.",
    },
  ];

  sectionHeader("Experience");
  experience.forEach((e) => {
    if (my > pageH - 90) {
      doc.addPage();
      my = 60;
    }
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    doc.setTextColor(...FOREST);
    doc.text(e.title, mx, my);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(...MUTED);
    doc.text(e.period, mx + mw, my, { align: "right" });
    my += 12;

    doc.setFont("helvetica", "italic");
    doc.setFontSize(9);
    doc.setTextColor(...EMERALD);
    doc.text(e.org, mx, my);
    my += 12;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(...INK);
    const b = doc.splitTextToSize(e.body, mw);
    doc.text(b, mx, my);
    my += b.length * 11 + 12;
  });

  // Selected projects
  sectionHeader("Selected Projects");
  const projects = [
    {
      tag: "Policy Coverage",
      title: "COP30 Climate Policy Coverage",
      desc:
        "Key outcomes on implementation, adaptation and the road ahead for developing countries.",
    },
    {
      tag: "Documentary",
      title: "Plastic Pollution & Youth Innovation",
      desc:
        "A solutions-focused film on youth-led circular economy innovations in Nigeria.",
    },
    {
      tag: "Documentary",
      title: "Sustainable Shea & Clean Energy",
      desc:
        "How clean cooking is protecting shea trees and lifting rural women in northern Nigeria.",
    },
  ];
  projects.forEach((p) => {
    if (my > pageH - 70) {
      doc.addPage();
      my = 60;
    }
    // tag pill
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7);
    const tagW = doc.getTextWidth(p.tag.toUpperCase()) + 12;
    doc.setFillColor(255, 244, 214);
    doc.roundedRect(mx, my - 8, tagW, 12, 6, 6, "F");
    doc.setTextColor(...ACCENT);
    doc.text(p.tag.toUpperCase(), mx + 6, my);
    my += 10;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    doc.setTextColor(...FOREST);
    doc.text(p.title, mx, my);
    my += 12;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(...INK);
    const dl = doc.splitTextToSize(p.desc, mw);
    doc.text(dl, mx, my);
    my += dl.length * 11 + 10;
  });

  // Expertise
  sectionHeader("Expertise");
  const expertise = [
    "Climate Policy",
    "Climate Finance",
    "Energy Transition",
    "Environmental Governance",
    "Documentary Production",
    "Solutions Journalism",
    "Investigative Reporting",
    "Community Climate Solutions",
  ];
  const colW = mw / 2;
  expertise.forEach((label, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = mx + col * colW;
    const y = my + row * 16;
    doc.setFillColor(...EMERALD);
    doc.circle(x + 3, y - 3, 2, "F");
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(...INK);
    doc.text(label, x + 10, y);
  });
  my += Math.ceil(expertise.length / 2) * 16 + 6;

  // Footer
  doc.setDrawColor(...LINE);
  doc.setLineWidth(0.5);
  doc.line(mx, pageH - 40, mx + mw, pageH - 40);
  doc.setFont("helvetica", "italic");
  doc.setFontSize(8);
  doc.setTextColor(...MUTED);
  doc.text("Oluwatoni Ogunbanjo · Climate Journalist · Abuja, Nigeria", mx, pageH - 26);

  doc.save("Oluwatoni-Ogunbanjo-CV.pdf");
}
