import { useState, useEffect, useRef, useCallback } from "react";
import profilePic from "./assets/profile pic generated.png";
import githubIcon from "./assets/github.webp";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Particle {
  id: number;
  x: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
}

interface Project {
  id: string;
  num: string;
  title: string;
  description: string;
  tags: string[];
  featured?: boolean;
  wide?: boolean;
}

interface Skill {
  icon: string;
  category: string;
  items: string[];
}

interface TimelineItem {
  year: string;
  institution: string;
  degree: string;
}

interface Achievement {
  icon: string;
  text: string;
}

interface VolItem {
  org: string;
  role: string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const SKILLS: Skill[] = [
  { icon: "{ }", category: "Languages", items: ["C#", "C#", "Python", "JavaScript", "SQL", "Java", "Visual Basic", "PHP"] },
  { icon: "</>" , category: "Back-End", items: ["Node.js", "Git & GitHub", "Docker"] },
  { icon: "UX" , category: "Front-End", items: ["Angular", "React", "HTML", "CSS", "Figma (UI/UX)"] },
  { icon: "DB" , category: "Databases", items: ["MongoDB", "SQL", "Supabase"] },
  { icon: "Σ"  , category: "Concepts", items: ["Object-Oriented Programming", "System Design", "Requirements Analysis"] },
  { icon: "✦"  , category: "Soft Skills", items: ["Team Leadership", "Problem Solving", "Communication"] },
];

const PROJECTS: Project[] = [
  {
    id: "aurix",
    num: "001 — FEATURED",
    title: "Aurix — Verified Digital Jewellery Marketplace",
    description:
      "Co-developed a large-scale SDGP project digitalising the Sri Lankan jewellery industry through a secure, verified online marketplace. Contributed to requirements analysis and system design. Designed innovative modules including an AI Jewellery Design Generator (text/sketch-to-image) and AR/Photo Upload Try-On feature.",
    tags: ["AI Generation", "AR Try-On", "System Design", "E-Commerce", "UN SDG"],
    featured: true,
  },
  {
    id: "sdg15",
    num: "002",
    title: "Life on Land Website — UN SDG #15",
    description:
      "Led a team of 4 to build an informational and interactive website promoting awareness of UN Sustainable Development Goal 15. Built the front-end using HTML and CSS, focusing on a visually appealing educational platform.",
    tags: ["HTML/CSS", "Team Lead", "UN SDG"],
  },
  {
    id: "agri",
    num: "003",
    title: "Agricultural Management System",
    description:
      "A comprehensive desktop application to streamline farm operations — managing crops, inventory, and sales. Developed core logic in C# and Visual Basic, demonstrating proficiency in OOP and Windows Forms.",
    tags: ["C#", "Visual Basic", "OOP", "Desktop App"],
  },
  {
    id: "hospital",
    num: "004",
    title: "Hospital Website",
    description:
      "Designed and built a hospital website using Figma for wireframes and UI/UX mockups, then implemented in HTML and CSS. Focused on clean, structured code and modern design principles.",
    tags: ["Figma", "HTML/CSS", "UI/UX Design", "Healthcare"],
    wide: true,
  },
];

const TIMELINE: TimelineItem[] = [
  { year: "2025 — Present", institution: "University of Westminster", degree: "BEng (Hons) Software Engineering Undergraduate" },
  { year: "2022 — 2024", institution: "GCE A/L", degree: "Biological Science — Passed Successfully" },
  { year: "2022 — 2023", institution: "ESOFT Metro Campus", degree: "Diploma in Information Technology" },
  { year: "2022", institution: "PSD Academy", degree: "Certificate in Graphic Design" },
];

const ACHIEVEMENTS: Achievement[] = [
  { icon: "◆", text: "Secured first 15 titles in Ballerina Competition — IEEE SB, University of Moratuwa" },
  { icon: "◆", text: "Participated in PeraBot Competition — University of Peradeniya" },
  { icon: "◆", text: "IET CipherX March Competition — IET on Campus IIT" },
  { icon: "◆", text: "Participated in Medusa 2.0 — ECSC, University of Kelaniya" },
  { icon: "◆", text: "Participated in AdaptIQ — WIE of IIT" },
];

const VOLUNTEERING: VolItem[] = [
  { org: "IEEE Students Branch · IIT", role: "Logistics Team Member — Event IX'25" },
  { org: "IEEE RAS · IIT", role: "Logistics Team Member — Event Tracktion" },
  { org: "IET · IIT", role: "Logistics Team Member — IET Summer School" },
  { org: "Rotaract Club · IIT", role: "Delegate Handling Co-Lead — Event Brandify" },
  { org: "Sasnaka Foundation", role: "Ex-Co — Math Camp, Gampaha District" },
  { org: "Sasnaka Foundation", role: "Member — Empower Her National Team" },
];

const NAV_LINKS = ["skills", "projects", "education", "achievements", "contact"] as const;
type NavSection = typeof NAV_LINKS[number];

// ─── Hooks ────────────────────────────────────────────────────────────────────

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return { ref, visible };
}

function useParticles(count: number): Particle[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    size: Math.random() * 4 + 2,
    duration: Math.random() * 20 + 15,
    delay: Math.random() * -30,
    opacity: Math.random() * 0.12 + 0.04,
  }));
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function SectionHeader({ title }: { title: string }) {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 20,
        marginBottom: 64,
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateY(20px)",
        transition: "all 0.7s ease",
      }}
    >
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 42, fontWeight: 700, color: "#f0f6ff", letterSpacing: -1 }}>{title}</h2>
      <div style={{ flex: 1, height: 1, background: "linear-gradient(to right, rgba(74,158,218,0.4), transparent)" }} />
    </div>
  );
}

function SkillCard({ skill, delay }: { skill: Skill; delay: number }) {
  const { ref, visible } = useReveal();
  const [hovered, setHovered] = useState(false);
  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? `linear-gradient(135deg, ${"#0d2647"}, ${"#081830"})` : "#081830",
        padding: "36px 32px",
        border: `1px solid ${hovered ? "rgba(74,158,218,0.4)" : "rgba(26,95,180,0.12)"}`,
        borderLeft: hovered ? `3px solid #2272d4` : "3px solid transparent",
        transition: "all 0.35s ease",
        transform: visible ? (hovered ? "translateY(-6px) scale(1.02)" : "none") : "translateY(30px)",
        opacity: visible ? 1 : 0,
        transitionDelay: `${delay}ms`,
        cursor: "default",
        borderRadius: "8px",
        boxShadow: hovered ? "0 8px 25px rgba(26,95,180,0.2)" : "none",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {hovered && (
        <div style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "2px",
          background: `linear-gradient(90deg, transparent, ${"#2272d4"}, transparent)`,
          animation: "shimmer 2s ease-in-out infinite",
        }} />
      )}
      <div style={{ fontSize: 28, marginBottom: 14, transition: "transform 0.3s ease", transform: hovered ? "scale(1.1)" : "scale(1)" }}>{skill.icon}</div>
      <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: 3, color: "#2272d4", textTransform: "uppercase", marginBottom: 12 }}>
        {skill.category}
      </div>
      <div style={{ fontSize: 14, color: "#7ea8cc", lineHeight: 1.9 }}>
        {skill.items.join(" · ")}
      </div>
    </div>
  );
}

function ProjectCard({ project, delay }: { project: Project; delay: number }) {
  const { ref, visible } = useReveal();
  const [hovered, setHovered] = useState(false);
  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: project.featured ? "linear-gradient(135deg, #0d2647, #081830)" : "#081830",
        padding: "48px 40px",
        border: `1px solid ${hovered ? "rgba(74,158,218,0.4)" : project.featured ? "rgba(74,158,218,0.25)" : "rgba(26,95,180,0.1)"}`,
        gridColumn: project.featured || project.wide ? "span 2" : "span 1",
        transition: "all 0.35s ease",
        opacity: visible ? 1 : 0,
        transform: visible ? (hovered ? "translateY(-8px) scale(1.02)" : "none") : "translateY(30px)",
        transitionDelay: `${delay}ms`,
        position: "relative",
        overflow: "hidden",
        borderRadius: "12px",
        boxShadow: hovered ? "0 12px 40px rgba(26,95,180,0.25)" : project.featured ? "0 8px 30px rgba(26,95,180,0.15)" : "none",
      }}
    >
      {project.featured && (
        <div style={{
          position: "absolute", top: -60, right: -60,
          width: 200, height: 200, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(26,95,180,0.15) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />
      )}
      <div style={{ position: "absolute", top: 0, right: 0, height: 3, width: hovered ? "100%" : 0, background: "linear-gradient(to left, #2272d4, transparent)", transition: "width 0.5s ease" }} />
      <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "#4a7299", letterSpacing: 2, marginBottom: 14 }}>{project.num}</div>
      <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, marginBottom: 16, letterSpacing: -0.5, transition: "color 0.3s ease", color: hovered ? "#ffffff" : "#f0f6ff" }}>{project.title}</h3>
      <p style={{ fontSize: 14, color: "#7ea8cc", lineHeight: 1.8, marginBottom: 24 }}>{project.description}</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {project.tags.map(tag => (
          <span key={tag} style={{
            fontFamily: "'DM Mono', monospace", fontSize: 10, letterSpacing: 1.5,
            padding: "5px 10px", color: "#b8dff5", border: "1px solid rgba(74,158,218,0.2)",
            textTransform: "uppercase", borderRadius: "4px",
            transition: "all 0.3s ease",
            background: hovered ? "rgba(34,114,212,0.3)" : "rgba(26,95,180,0.2)",
            transform: hovered ? "scale(1.05)" : "scale(1)",
          }}>{tag}</span>
        ))}
      </div>
    </div>
  );
}

function TimelineEntry({ item, delay }: { item: TimelineItem; delay: number }) {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      style={{
        position: "relative",
        paddingBottom: 48,
        paddingLeft: 40,
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateX(-20px)",
        transition: "all 0.6s ease",
        transitionDelay: `${delay}ms`,
      }}
    >
      <div style={{
        position: "absolute", left: -4, top: 8, width: 10, height: 10,
        borderRadius: "50%", background: "#2272d4",
        boxShadow: "0 0 12px rgba(34,114,212,0.7)",
      }} />
      <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "#2272d4", letterSpacing: 3, marginBottom: 8, textTransform: "uppercase" }}>{item.year}</p>
      <p style={{ fontFamily: "'Syne', sans-serif", fontSize: 18, fontWeight: 700, color: "#f0f6ff", marginBottom: 6 }}>{item.institution}</p>
      <p style={{ fontSize: 14, color: "#7ea8cc" }}>{item.degree}</p>
    </div>
  );
}

function AchievementItem({ item, delay }: { item: Achievement; delay: number }) {
  const { ref, visible } = useReveal();
  const [hovered, setHovered] = useState(false);
  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? `linear-gradient(135deg, ${"#0d2647"}, ${"#081830"})` : "#081830",
        border: `1px solid ${hovered ? "rgba(74,158,218,0.3)" : "rgba(26,95,180,0.1)"}`,
        padding: "28px 32px",
        display: "flex",
        alignItems: "flex-start",
        gap: 20,
        transition: "all 0.3s ease",
        opacity: visible ? 1 : 0,
        transform: visible ? (hovered ? "translateY(-4px) scale(1.02)" : "none") : "translateY(20px)",
        transitionDelay: `${delay}ms`,
        borderRadius: "8px",
        boxShadow: hovered ? "0 8px 25px rgba(26,95,180,0.2)" : "none",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {hovered && (
        <div style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "2px",
          background: `linear-gradient(90deg, transparent, ${"#2272d4"}, transparent)`,
          animation: "shimmer 2s ease-in-out infinite",
        }} />
      )}
      <div style={{
        width: 36, height: 36, borderRadius: "50%",
        background: "rgba(26,95,180,0.2)", border: "1px solid rgba(74,158,218,0.3)",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 14, flexShrink: 0, marginTop: 2,
        transition: "all 0.3s ease",
        transform: hovered ? "scale(1.1)" : "scale(1)",
        boxShadow: hovered ? "0 0 15px rgba(34,114,212,0.4)" : "none",
      }}>{item.icon}</div>
      <p style={{ fontSize: 14, color: "#7ea8cc", lineHeight: 1.6 }}>{item.text}</p>
    </div>
  );
}

function VolCard({ item, delay }: { item: VolItem; delay: number }) {
  const { ref, visible } = useReveal();
  const [hovered, setHovered] = useState(false);
  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? `linear-gradient(135deg, ${"#0d2647"}, ${"#081830"})` : "#081830",
        border: `1px solid ${hovered ? "rgba(74,158,218,0.3)" : "rgba(26,95,180,0.1)"}`,
        padding: 28,
        transition: "all 0.3s ease",
        transform: visible ? (hovered ? "translateY(-6px) scale(1.02)" : "none") : "translateY(20px)",
        opacity: visible ? 1 : 0,
        transitionDelay: `${delay}ms`,
        borderRadius: "8px",
        boxShadow: hovered ? "0 8px 25px rgba(26,95,180,0.2)" : "none",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {hovered && (
        <div style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "2px",
          background: `linear-gradient(90deg, transparent, ${"#2272d4"}, transparent)`,
          animation: "shimmer 2s ease-in-out infinite",
        }} />
      )}
      <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 9, color: "#2272d4", letterSpacing: 2, textTransform: "uppercase", marginBottom: 8 }}>
        {item.org}
      </p>
      <p style={{ fontFamily: "'Syne', sans-serif", fontSize: 13, fontWeight: 700, lineHeight: 1.4, transition: "color 0.3s ease", color: hovered ? "#ffffff" : "#f0f6ff" }}>
        {item.role}
      </p>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function SanuthmiPortfolio() {
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [ringPos, setRingPos] = useState({ x: -100, y: -100 });
  const [activeSection, setActiveSection] = useState<NavSection>("skills");
  const [showGoToTop, setShowGoToTop] = useState(false);
  const ringRef = useRef({ x: -100, y: -100 });
  const animRef = useRef<number>(0);
  const particles = useParticles(18);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY });
    ringRef.current = { x: e.clientX, y: e.clientY };
  }, []);

  useEffect(() => {
    let cx = -100, cy = -100;
    const animate = () => {
      cx += (ringRef.current.x - cx) * 0.12;
      cy += (ringRef.current.y - cy) * 0.12;
      setRingPos({ x: cx, y: cy });
      animRef.current = requestAnimationFrame(animate);
    };
    animRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animRef.current);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowGoToTop(window.scrollY > window.innerHeight / 2);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: NavSection) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActiveSection(id);
  };

  const colors = {
    deepest: "#020a18",
    deep: "#050f22",
    dark: "#081830",
    mid: "#0d2647",
    cobalt: "#1a5fb4",
    cobaltBright: "#2272d4",
    sky: "#4a9eda",
    white: "#f0f6ff",
    dimText: "#7ea8cc",
    mutedText: "#4a7299",
  };

  return (
    <div onMouseMove={handleMouseMove} style={{ background: colors.deepest, color: colors.white, fontFamily: "'Syne', sans-serif", overflowX: "hidden", cursor: "none", minHeight: "100vh" }}>
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,400&family=DM+Mono:wght@300;400;500&family=Syne:wght@400;600;700;800&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { cursor: none !important; }
        @keyframes floatUp {
          from { transform: translateY(100vh); opacity: 0; }
          10% { opacity: 0.12; }
          90% { opacity: 0.06; }
          to { transform: translateY(-100px); opacity: 0; }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes pulseGlow {
          0%, 100% { box-shadow: 0 0 12px rgba(34,114,212,0.5); }
          50% { box-shadow: 0 0 24px rgba(34,114,212,0.9); }
        }
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        @keyframes textGlow {
          0%, 100% { text-shadow: 0 0 5px rgba(34,114,212,0.3); }
          50% { text-shadow: 0 0 20px rgba(34,114,212,0.6), 0 0 30px rgba(34,114,212,0.4); }
        }
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.1); opacity: 1; }
        }
        .go-to-top {
          position: fixed;
          bottom: 80px;
          right: 20px;
          z-index: 1000;
        }
        @media (max-width: 768px) {
          .go-to-top {
            bottom: 100px;
            right: 15px;
          }
        }
      `}</style>

      {/* Custom Cursor */}
      <div style={{
        position: "fixed", width: 10, height: 10, borderRadius: "50%",
        background: colors.cobaltBright, pointerEvents: "none", zIndex: 9999,
        left: mousePos.x - 5, top: mousePos.y - 5,
        mixBlendMode: "screen", transition: "transform 0.1s",
      }} />
      <div style={{
        position: "fixed", width: 36, height: 36, borderRadius: "50%",
        border: "1.5px solid rgba(74,158,218,0.5)", pointerEvents: "none", zIndex: 9998,
        left: ringPos.x - 18, top: ringPos.y - 18,
        transition: "width 0.2s, height 0.2s",
      }} />

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "24px 60px", display: "flex", justifyContent: "space-between", alignItems: "center",
        background: "linear-gradient(to bottom, rgba(2,10,24,0.95), transparent)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid rgba(74,158,218,0.1)",
      }}>
        <span style={{
          fontFamily: "'DM Mono', monospace", fontSize: 13, color: colors.cobaltBright,
          letterSpacing: 3, cursor: "none", transition: "all 0.3s ease",
        }}>SJ</span>
        <div style={{ display: "flex", gap: 40 }}>
          {NAV_LINKS.map(link => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              style={{
                fontFamily: "'DM Mono', monospace", fontSize: 11, letterSpacing: 2,
                textTransform: "capitalize", color: activeSection === link ? colors.white : colors.dimText,
                background: "none", border: "none", cursor: "none",
                borderBottom: activeSection === link ? `1px solid ${colors.cobaltBright}` : "1px solid transparent",
                paddingBottom: 4, transition: "all 0.3s ease",
                position: "relative", overflow: "hidden",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.color = colors.cobaltBright;
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.color = activeSection === link ? colors.white : colors.dimText;
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >{link}</button>
          ))}
        </div>
      </nav>

      {/* HERO */}
        <section
          style={{
            minHeight: "100vh",
            width: "100%",
            display: "grid",
            gridTemplateColumns: "1fr 1.2fr",
            alignItems: "center",
            justifyContent: "center",
            maxWidth: "5000px",
            margin: "0 auto",
            padding: "0 clamp(20px, 6vw, 80px)",
            position: "relative",
            overflow: "hidden",
          }}
        >        {/* BG layers */}
        <div style={{
          position: "absolute", inset: 0,
          background: `radial-gradient(ellipse 80% 60% at 70% 40%, rgba(26,95,180,0.18) 0%, transparent 60%),
                       linear-gradient(135deg, ${colors.deepest} 0%, ${colors.deep} 60%, #030d1e 100%)`,
          animation: "gradientShift 8s ease-in-out infinite",
          backgroundSize: "200% 200%",
        }} />
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "linear-gradient(rgba(26,95,180,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(26,95,180,0.06) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage: "radial-gradient(ellipse at center, rgba(0,0,0,0.4) 0%, transparent 70%)",
        }} />

        {/* Enhanced Particles */}
        {particles.map(p => (
          <div key={p.id} style={{
            position: "absolute", borderRadius: "50%",
            background: `linear-gradient(45deg, ${colors.cobaltBright}, ${colors.sky})`,
            width: p.size, height: p.size,
            left: `${p.x}%`, opacity: p.opacity,
            animation: `floatUp ${p.duration}s ${p.delay}s linear infinite`,
            boxShadow: `0 0 ${p.size * 2}px rgba(34,114,212,0.3)`,
          }} />
        ))}

        {/* Floating Geometric Shapes */}
        <div style={{
          position: "absolute", top: "20%", left: "10%",
          width: 60, height: 60, border: `2px solid ${colors.cobaltBright}`,
          animation: "float 6s ease-in-out infinite, rotate 20s linear infinite",
          opacity: 0.1,
        }} />
        <div style={{
          position: "absolute", top: "60%", right: "15%",
          width: 40, height: 40, background: colors.sky,
          borderRadius: "50%", animation: "float 8s ease-in-out infinite reverse",
          opacity: 0.08,
        }} />
        <div style={{
          position: "absolute", top: "40%", left: "80%",
          width: 80, height: 4, background: `linear-gradient(90deg, transparent, ${colors.cobaltBright}, transparent)`,
          animation: "pulse 4s ease-in-out infinite",
          opacity: 0.15,
        }} />
        <div style={{
          position: "absolute", bottom: "30%", left: "5%",
          width: 30, height: 30, border: `1px solid ${colors.sky}`,
          transform: "rotate(45deg)", animation: "float 7s ease-in-out infinite",
          opacity: 0.12,
        }} />

        {/* Hero Left */}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "120px 60px 80px", position: "relative", zIndex: 2 }}>
          {/* <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: colors.cobaltBright, letterSpacing: 4, textTransform: "uppercase", marginBottom: 24, animation: "fadeUp 0.8s 0.2s both, textGlow 3s ease-in-out infinite 1s" }}>
            // Available for internships
          </p> */}
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(64px, 7vw, 96px)", fontWeight: 900, lineHeight: 1.0, letterSpacing: -2, animation: "fadeUp 0.8s 0.4s both" }}>
            Sanuthmi Jayalath
          </h1>
          <p style={{ marginTop: 20, fontFamily: "'Syne', sans-serif", fontSize: 18, fontWeight: 600, letterSpacing: 6, textTransform: "uppercase", color: colors.dimText, animation: "fadeUp 0.8s 0.6s both" }}>
            Full-Stack Engineer
          </p>
          <p style={{ marginTop: 36, fontSize: 17, lineHeight: 1.8, color: colors.dimText, maxWidth: 460, animation: "fadeUp 0.8s 0.8s both" }}>
            Second-year Software Engineering undergraduate with a strong foundation in programming, problem-solving, and teamwork. Experienced in Java, Python, C#, and web technologies through academic and hands-on projects.
          </p>
          {/* CV Download Button and GitHub Link Below Description */}
          <div style={{ marginTop: 24, marginBottom: 24, display: "flex", gap: 16, alignItems: "center" }}>
            <a
              href="/Sanuthmi Jayalath CV resume.pdf"
              download="Sanuthmi Jayalath CV resume.pdf"
              style={{
                display: "inline-block",
                padding: "12px 28px",
                background: `linear-gradient(135deg, ${colors.cobaltBright}, ${colors.sky})`,
                color: colors.white,
                fontFamily: "'Syne', sans-serif",
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: 2,
                textTransform: "uppercase",
                border: "none",
                borderRadius: "8px",
                boxShadow: `0 4px 15px rgba(26,95,180,0.3)`,
                textDecoration: "none",
                transition: "all 0.3s ease",
                cursor: "pointer"
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = `linear-gradient(135deg, ${colors.sky}, ${colors.cobaltBright})`;
                e.currentTarget.style.boxShadow = `0 8px 25px rgba(34,114,212,0.5)`;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = `linear-gradient(135deg, ${colors.cobaltBright}, ${colors.sky})`;
                e.currentTarget.style.boxShadow = `0 4px 15px rgba(26,95,180,0.3)`;
              }}
            >Download CV</a>
            <a
              href="https://github.com/sanu202"
              target="_blank"
              rel="noreferrer"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 48,
                height: 48,
                border: "1px solid rgba(74,158,218,0.3)",
                borderRadius: "50%",
                background: "rgba(26,95,180,0.1)",
                color: colors.white,
                textDecoration: "none",
                transition: "all 0.3s ease",
                cursor: "pointer",
                fontSize: 20
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = "rgba(26,95,180,0.2)";
                e.currentTarget.style.borderColor = colors.cobaltBright;
                e.currentTarget.style.boxShadow = "0 4px 15px rgba(26,95,180,0.4)";
                e.currentTarget.style.transform = "scale(1.1)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = "rgba(26,95,180,0.1)";
                e.currentTarget.style.borderColor = "rgba(74,158,218,0.3)";
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.transform = "scale(1)";
              }}
            >
              <img src={githubIcon} alt="GitHub" style={{ width: 32, height: 32, objectFit: "contain" }} />
            </a>
          </div>
        </div>

      {/* Hero Right — Avatar */}
<div
  style={{
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    zIndex: 2,
    padding: "120px 60px 80px",
  }}
>
  <div
    style={{
      position: "relative",
      width: 400,
      height: 500,
      animation: "fadeIn 1s 0.8s both",
    }}
  >
    {/* Glowing aura effect */}
    <div
      style={{
        position: "absolute",
        top: -30,
        left: -30,
        right: -30,
        bottom: -30,
        borderRadius: "50%",
        background: `radial-gradient(circle, rgba(34,114,212,0.1) 0%, transparent 70%)`,
        animation: "pulse 4s ease-in-out infinite",
        zIndex: 0,
      }}
    />
    {/* decorative borders */}
    <div
      style={{
        position: "absolute",
        top: -20,
        left: -20,
        right: 20,
        bottom: 20,
        border: "1px solid rgba(74,158,218,0.2)",
        borderRadius: "8px",
        background: "linear-gradient(45deg, rgba(26,95,180,0.1), transparent)",
      }}
    />

    <div
      style={{
        position: "absolute",
        top: 20,
        left: 20,
        right: -20,
        bottom: -20,
        background:
          "linear-gradient(135deg, rgba(26,95,180,0.25), transparent)",
        borderRadius: "8px",
        boxShadow: "inset 0 0 20px rgba(26,95,180,0.1)",
      }}
    />

    {/* Profile Image */}
    <div
      style={{
        position: "relative",
        zIndex: 1,
        width: "100%",
        height: "100%",
        overflow: "hidden",
        borderRadius: "8px",
        boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
      }}
    >
      <img
        src={profilePic}
        alt="Sanuthmi Jayalath"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transition: "transform 0.3s ease",
        }}
        onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.05)")}
        onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
      />

      {/* gradient overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, transparent 60%, rgba(2,10,24,0.85) 100%)",
        }}
      />

      <span
        style={{
          position: "absolute",
          bottom: 24,
          left: "50%",
          transform: "translateX(-50%)",
          fontFamily: "'DM Mono', monospace",
          fontSize: 10,
          letterSpacing: 3,
          color: colors.cobaltBright,
          zIndex: 3,
          animation: "textGlow 3s ease-in-out infinite",
        }}
      >
      </span>
    </div>

    {/* badge */}
    {/* <div
      style={{
        position: "absolute",
        top: 50,
        right: -34,
        background: `linear-gradient(135deg, ${colors.mid}, ${colors.dark})`,
        border: "1px solid rgba(74,158,218,0.3)",
        padding: "14px 18px",
        zIndex: 10,
        borderRadius: "8px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
        clipPath: "polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))",
      }}
    >
      <span
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 28,
          fontWeight: 700,
          color: colors.cobaltBright,
          display: "block",
        }}
      >
        4+
      </span>
      <span
        style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: 9,
          letterSpacing: 2,
          color: colors.dimText,
          textTransform: "uppercase",
        }}
      >
        Projects
      </span>
    </div> */}
  </div>
</div>

        {/* Scroll hint */}
        <div style={{
          position: "absolute", bottom: 40, left: 60, display: "flex", alignItems: "center", gap: 12,
          fontFamily: "'DM Mono', monospace", fontSize: 10, letterSpacing: 3, color: colors.mutedText,
          textTransform: "uppercase", zIndex: 2, animation: "fadeIn 1s 1.4s both",
        }}>
          <div style={{ width: 40, height: 1, background: colors.cobalt }} />
          scroll to explore
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" style={{
        background: `linear-gradient(to bottom, ${colors.deepest}, ${colors.deep})`,
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Background pattern */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "radial-gradient(circle at 25% 25%, rgba(34,114,212,0.03) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(74,158,218,0.02) 0%, transparent 50%)",
          animation: "gradientShift 10s ease-in-out infinite",
          backgroundSize: "400px 400px",
        }} />
        <div style={{ position: "relative", zIndex: 1, maxWidth: 1200, margin: "0 auto", padding: "100px 60px" }}>
          <SectionHeader title="Technical Skills" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 2 }}>
            {SKILLS.map((skill, i) => <SkillCard key={skill.category} skill={skill} delay={i * 80} />)}
          </div>
        </div>1740
      </section>

      {/* PROJECTS */}
      <section id="projects" style={{
        background: colors.deep,
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Background pattern */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "linear-gradient(45deg, rgba(34,114,212,0.02) 25%, transparent 25%), linear-gradient(-45deg, rgba(34,114,212,0.02) 25%, transparent 25%)",
          backgroundSize: "60px 60px",
          animation: "gradientShift 15s ease-in-out infinite",
        }} />
        <div style={{ position: "relative", zIndex: 1, maxWidth: 1200, margin: "0 auto", padding: "100px 60px" }}>
          <SectionHeader title="Projects" />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}>
            {PROJECTS.map((p, i) => <ProjectCard key={p.id} project={p} delay={i * 100} />)}
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" style={{ background: `linear-gradient(to bottom, ${colors.deep}, ${colors.deepest})` }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "100px 60px" }}>
          <SectionHeader title="Education" />
          <div style={{ position: "relative", paddingLeft: 40, borderLeft: "1px solid rgba(26,95,180,0.4)" }}>
            {TIMELINE.map((item, i) => <TimelineEntry key={item.institution} item={item} delay={i * 120} />)}
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section id="achievements" style={{ background: colors.deepest }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "100px 60px" }}>
          <SectionHeader title="Achievements" />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2, marginBottom: 80 }}>
            {ACHIEVEMENTS.map((item, i) => <AchievementItem key={item.text} item={item} delay={i * 80} />)}
          </div>
          <SectionHeader title="Volunteering" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 2 }}>
            {VOLUNTEERING.map((item, i) => <VolCard key={item.role} item={item} delay={i * 80} />)}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{
        background: colors.deep,
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Background pattern */}
        <div style={{
          position: "absolute", inset: 0,
          background: `radial-gradient(circle at center, rgba(34,114,212,0.05) 0%, transparent 50%)`,
          animation: "pulse 6s ease-in-out infinite",
        }} />
        <div style={{ position: "relative", zIndex: 1, maxWidth: 700, margin: "0 auto", padding: "100px 60px", textAlign: "center" }}>
          <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: colors.cobaltBright, letterSpacing: 4, textTransform: "uppercase", marginBottom: 20 }}>// Let's connect</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 52, fontWeight: 900, letterSpacing: -2, lineHeight: 1.1, marginBottom: 24 }}>
            Open to<br /><em>Opportunities</em>
          </h2>
          <p style={{ fontSize: 16, color: colors.dimText, lineHeight: 1.7, marginBottom: 48 }}>
            Currently seeking internship opportunities to grow my skills, gain practical industry experience, and contribute to impactful projects in software engineering.
          </p>
          {/* Contact Form */}
          <div style={{ marginTop: 48, maxWidth: 500, margin: "48px auto 0" }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 700, marginBottom: 24, textAlign: "center", color: colors.white }}>
              Send a Message
            </h3>
            <form action="mailto:imansa.20242149@iit.ac.lk" method="post" encType="text/plain" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <input
                type="email"
                name="from"
                placeholder="Your Email"
                required
                style={{
                  padding: "12px 16px",
                  background: "rgba(26,95,180,0.1)",
                  border: "1px solid rgba(74,158,218,0.3)",
                  borderRadius: "8px",
                  color: colors.white,
                  fontFamily: "'Syne', sans-serif",
                  fontSize: 14,
                  outline: "none",
                  transition: "border-color 0.3s ease"
                }}
                onFocus={e => e.currentTarget.style.borderColor = colors.cobaltBright}
                onBlur={e => e.currentTarget.style.borderColor = "rgba(74,158,218,0.3)"}
              />
              <textarea
                name="message"
                placeholder="Your Message"
                rows={5}
                required
                style={{
                  padding: "12px 16px",
                  background: "rgba(26,95,180,0.1)",
                  border: "1px solid rgba(74,158,218,0.3)",
                  borderRadius: "8px",
                  color: colors.white,
                  fontFamily: "'Syne', sans-serif",
                  fontSize: 14,
                  outline: "none",
                  resize: "vertical",
                  transition: "border-color 0.3s ease"
                }}
                onFocus={e => e.currentTarget.style.borderColor = colors.cobaltBright}
                onBlur={e => e.currentTarget.style.borderColor = "rgba(74,158,218,0.3)"}
              ></textarea>
              <button
                type="submit"
                style={{
                  padding: "12px 32px",
                  background: `linear-gradient(135deg, ${colors.cobalt}, ${colors.cobaltBright})`,
                  color: colors.white,
                  fontFamily: "'Syne', sans-serif",
                  fontSize: 14,
                  fontWeight: 700,
                  letterSpacing: 1,
                  textTransform: "uppercase",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  boxShadow: `0 4px 15px rgba(26,95,180,0.3)`
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = `linear-gradient(135deg, ${colors.cobaltBright}, ${colors.sky})`;
                  e.currentTarget.style.boxShadow = `0 8px 25px rgba(34,114,212,0.5)`;
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = `linear-gradient(135deg, ${colors.cobalt}, ${colors.cobaltBright})`;
                  e.currentTarget.style.boxShadow = `0 4px 15px rgba(26,95,180,0.3)`;
                }}
              >
                Email Me
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Go to Top Button */}
      <div className="go-to-top" style={{
        opacity: showGoToTop ? 1 : 0,
        transition: 'opacity 0.3s ease',
        pointerEvents: showGoToTop ? 'auto' : 'none',
      }}>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          style={{
            background: `linear-gradient(135deg, ${colors.cobalt}, ${colors.cobaltBright})`,
            color: colors.white,
            fontFamily: "'DM Mono', monospace",
            fontSize: 10,
            letterSpacing: 2,
            textTransform: "uppercase",
            border: "none",
            borderRadius: "4px",
            padding: "8px 16px",
            cursor: "pointer",
            transition: "all 0.3s ease",
            boxShadow: `0 2px 8px rgba(26,95,180,0.3)`
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = `linear-gradient(135deg, ${colors.cobaltBright}, ${colors.sky})`;
            e.currentTarget.style.boxShadow = `0 4px 12px rgba(34,114,212,0.5)`;
            e.currentTarget.style.transform = "translateY(-2px)";
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = `linear-gradient(135deg, ${colors.cobalt}, ${colors.cobaltBright})`;
            e.currentTarget.style.boxShadow = `0 2px 8px rgba(26,95,180,0.3)`;
            e.currentTarget.style.transform = "translateY(0)";
          }}
        >
          ↑ Top
        </button>
      </div>

      {/* FOOTER */}
      <footer style={{
        background: colors.deepest,
        borderTop: "1px solid rgba(26,95,180,0.15)",
        padding: "24px 60px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Subtle background pattern */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "linear-gradient(90deg, rgba(34,114,212,0.02) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }} />
        <div style={{ position: "relative", zIndex: 1, display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: colors.mutedText, letterSpacing: 1 }}>© 2025 Sanuthmi Jayalath · All rights reserved</span>
          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: colors.cobaltBright, letterSpacing: 2, animation: "textGlow 3s ease-in-out infinite" }}>FULL-STACK DEVELOPER</span>
        </div>
      </footer>
    </div>
  );
}
