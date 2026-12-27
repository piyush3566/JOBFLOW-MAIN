import type { CSSProperties } from "react";
import { ResumeData } from "@/context/ResumeContext";
import { formatDate, formatDateRange } from "@/lib/dates";
import { getFontStack } from "@/data/resumeFonts";
import { Mail, Phone, Linkedin, Github, Globe } from "lucide-react";

/* ─── Contact row helper ─── */
const ContactRow = ({ p, separator = "|", className = "text-gray-500" }: { p: ResumeData["personal"]; separator?: string; className?: string }) => {
  const items = [p.email, p.phone, p.linkedin, p.github, p.portfolio].filter(Boolean);
  return items.length ? (
    <div className={`flex flex-wrap gap-1 text-xs ${className}`}>
      {items.map((item, i) => (
        <span key={i}>{item}{i < items.length - 1 ? ` ${separator} ` : ""}</span>
      ))}
    </div>
  ) : null;
};

/* ─── Skill bar helper ─── */
const SkillBar = ({ name, level }: { name: string; level: string }) => {
  const w = level === "Expert" ? "100%" : level === "Intermediate" ? "66%" : "33%";
  return (
    <div className="mb-1.5">
      <div className="flex justify-between text-xs mb-0.5">
        <span>{name}</span>
        <span className="text-gray-400">{level}</span>
      </div>
      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <div className="h-full rounded-full bg-gray-400" style={{ width: w }} />
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════
   1. MODERN — Indigo accent, clean layout
   ═══════════════════════════════════════════ */
export const ModernTemplate = ({ data }: { data: ResumeData }) => {
  const { personal: p, education, experience, skills, projects, certifications } = data;
  return (
    <div className="bg-white text-gray-800 p-8 min-h-[1056px] text-[13px] leading-relaxed" style={{ fontFamily: "'Segoe UI', sans-serif", width: "100%" }}>
      <div className="border-b-2 border-indigo-500 pb-4 mb-5">
        <h1 className="text-2xl font-bold text-gray-900">{p.fullName || "Your Name"}</h1>
        {p.summary && <p className="text-gray-600 mt-1 text-sm">{p.summary}</p>}
        <div className="flex flex-wrap gap-4 mt-2 text-xs text-gray-500">
          {p.email && <span className="flex items-center gap-1"><Mail className="w-3 h-3" />{p.email}</span>}
          {p.phone && <span className="flex items-center gap-1"><Phone className="w-3 h-3" />{p.phone}</span>}
          {p.linkedin && <span className="flex items-center gap-1"><Linkedin className="w-3 h-3" />{p.linkedin}</span>}
          {p.github && <span className="flex items-center gap-1"><Github className="w-3 h-3" />{p.github}</span>}
          {p.portfolio && <span className="flex items-center gap-1"><Globe className="w-3 h-3" />{p.portfolio}</span>}
        </div>
      </div>

      {experience.length > 0 && (
        <div className="mb-5">
          <h2 className="text-sm font-bold uppercase tracking-wider text-indigo-600 mb-2">Experience</h2>
          {experience.map(e => (
            <div key={e.id} className="mb-3">
              <div className="flex justify-between items-baseline">
                <div><span className="font-semibold">{e.role}</span>{e.company && <span className="text-gray-500"> — {e.company}</span>}</div>
                <span className="text-xs text-gray-400 whitespace-nowrap ml-2">{formatDateRange(e.startDate, e.endDate)}</span>
              </div>
              {e.description && <p className="text-gray-600 mt-0.5 whitespace-pre-line">{e.description}</p>}
            </div>
          ))}
        </div>
      )}

      {education.length > 0 && (
        <div className="mb-5">
          <h2 className="text-sm font-bold uppercase tracking-wider text-indigo-600 mb-2">Education</h2>
          {education.map(e => (
            <div key={e.id} className="mb-3">
              <div className="flex justify-between items-baseline">
                <div><span className="font-semibold">{e.degree}</span>{e.institution && <span className="text-gray-500"> — {e.institution}</span>}</div>
                <span className="text-xs text-gray-400 whitespace-nowrap ml-2">{formatDateRange(e.startDate, e.endDate)}</span>
              </div>
              {e.description && <p className="text-gray-600 mt-0.5">{e.description}</p>}
            </div>
          ))}
        </div>
      )}

      {skills.length > 0 && (
        <div className="mb-5">
          <h2 className="text-sm font-bold uppercase tracking-wider text-indigo-600 mb-2">Skills</h2>
          <div className="flex flex-wrap gap-1.5">
            {skills.map(s => (
              <span key={s.id} className="px-2 py-0.5 bg-indigo-50 text-indigo-700 rounded text-xs font-medium">{s.name}</span>
            ))}
          </div>
        </div>
      )}

      {projects.length > 0 && (
        <div className="mb-5">
          <h2 className="text-sm font-bold uppercase tracking-wider text-indigo-600 mb-2">Projects</h2>
          {projects.map(pr => (
            <div key={pr.id} className="mb-3">
              <div><span className="font-semibold">{pr.name}</span>{pr.techStack && <span className="text-gray-400 text-xs ml-1">({pr.techStack})</span>}</div>
              {pr.description && <p className="text-gray-600 mt-0.5">{pr.description}</p>}
              {pr.githubLink && <a href={pr.githubLink} className="text-indigo-500 text-xs hover:underline">{pr.githubLink}</a>}
            </div>
          ))}
        </div>
      )}

      {certifications.length > 0 && (
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-indigo-600 mb-2">Certifications</h2>
          {certifications.map(c => (
            <div key={c.id} className="mb-1">
              <span className="font-semibold">{c.name}</span>{c.issuer && ` — ${c.issuer}`} {c.date && <span className="text-xs text-gray-400">({formatDate(c.date)})</span>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/* ═══════════════════════════════════════════
   2. CLASSIC — Dark header, serif typography
   ═══════════════════════════════════════════ */
export const ClassicTemplate = ({ data }: { data: ResumeData }) => {
  const { personal: p, education, experience, skills, projects, certifications } = data;
  return (
    <div className="bg-white text-gray-800 min-h-[1056px] text-[13px] leading-relaxed" style={{ fontFamily: "'Georgia', 'Times New Roman', serif", width: "100%" }}>
      <div className="bg-gray-900 text-white px-8 py-6">
        <h1 className="text-2xl font-bold tracking-wide">{p.fullName || "Your Name"}</h1>
        {p.summary && <p className="text-gray-300 mt-1.5 text-sm leading-relaxed">{p.summary}</p>}
        <div className="flex flex-wrap gap-3 mt-2 text-xs text-gray-400">
          {p.email && <span>{p.email}</span>}
          {p.phone && <span>• {p.phone}</span>}
          {p.linkedin && <span>• {p.linkedin}</span>}
          {p.github && <span>• {p.github}</span>}
          {p.portfolio && <span>• {p.portfolio}</span>}
        </div>
      </div>

      <div className="p-8">
        {experience.length > 0 && (
          <div className="mb-6">
            <h2 className="text-sm font-bold uppercase tracking-wider border-b-2 border-gray-800 pb-1 mb-3 text-gray-900">Professional Experience</h2>
            {experience.map(e => (
              <div key={e.id} className="mb-4">
                <div className="flex justify-between items-baseline">
                  <h3 className="font-bold text-gray-900">{e.role}</h3>
                  <span className="text-xs text-gray-400 italic whitespace-nowrap">{formatDateRange(e.startDate, e.endDate)}</span>
                </div>
                <div className="text-gray-500 text-xs italic">{e.company}</div>
                {e.description && <p className="text-gray-600 mt-1 whitespace-pre-line">{e.description}</p>}
              </div>
            ))}
          </div>
        )}

        {education.length > 0 && (
          <div className="mb-6">
            <h2 className="text-sm font-bold uppercase tracking-wider border-b-2 border-gray-800 pb-1 mb-3 text-gray-900">Education</h2>
            {education.map(e => (
              <div key={e.id} className="mb-3">
                <div className="flex justify-between items-baseline">
                  <h3 className="font-bold text-gray-900">{e.degree}</h3>
                  <span className="text-xs text-gray-400 italic whitespace-nowrap">{formatDateRange(e.startDate, e.endDate)}</span>
                </div>
                <div className="text-gray-500 text-xs italic">{e.institution}</div>
                {e.description && <p className="text-gray-600 mt-1">{e.description}</p>}
              </div>
            ))}
          </div>
        )}

        {skills.length > 0 && (
          <div className="mb-6">
            <h2 className="text-sm font-bold uppercase tracking-wider border-b-2 border-gray-800 pb-1 mb-3 text-gray-900">Skills</h2>
            <p className="text-gray-700">{skills.map(s => s.name).join("  •  ")}</p>
          </div>
        )}

        {projects.length > 0 && (
          <div className="mb-6">
            <h2 className="text-sm font-bold uppercase tracking-wider border-b-2 border-gray-800 pb-1 mb-3 text-gray-900">Projects</h2>
            {projects.map(pr => (
              <div key={pr.id} className="mb-3">
                <span className="font-bold text-gray-900">{pr.name}</span>{pr.techStack && <span className="text-xs text-gray-400 italic ml-1">({pr.techStack})</span>}
                {pr.description && <p className="text-gray-600 mt-0.5">{pr.description}</p>}
              </div>
            ))}
          </div>
        )}

        {certifications.length > 0 && (
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider border-b-2 border-gray-800 pb-1 mb-3 text-gray-900">Certifications</h2>
            {certifications.map(c => (
              <div key={c.id} className="mb-1.5">
                <span className="font-bold text-gray-900">{c.name}</span>{c.issuer && <span className="text-gray-500"> — {c.issuer}</span>}
                {c.date && <span className="text-xs text-gray-400 ml-1">({formatDate(c.date)})</span>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════
   3. MINIMAL — Ultra-clean, centered header
   ═══════════════════════════════════════════ */
export const MinimalTemplate = ({ data }: { data: ResumeData }) => {
  const { personal: p, education, experience, skills, projects, certifications } = data;
  return (
    <div className="bg-white text-gray-700 p-8 min-h-[1056px] text-[13px] leading-relaxed" style={{ fontFamily: "'Helvetica Neue', Arial, sans-serif", width: "100%" }}>
      <div className="text-center mb-6 pb-4 border-b border-gray-200">
        <h1 className="text-xl font-light uppercase tracking-wider text-gray-900">{p.fullName || "Your Name"}</h1>
        <ContactRow p={p} separator="•" className="justify-center mt-2 text-gray-400" />
        {p.summary && <p className="text-gray-500 mt-3 max-w-lg mx-auto text-sm">{p.summary}</p>}
      </div>

      {experience.length > 0 && (
        <div className="mb-5">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">Experience</h2>
          <div className="border-l-2 border-gray-200 pl-4 space-y-3">
            {experience.map(e => (
              <div key={e.id}>
                <div className="font-medium text-gray-900">{e.role} <span className="font-normal text-gray-400">at {e.company}</span></div>
                <div className="text-xs text-gray-400">{formatDateRange(e.startDate, e.endDate)}</div>
                {e.description && <p className="text-gray-500 mt-0.5 whitespace-pre-line">{e.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {education.length > 0 && (
        <div className="mb-5">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">Education</h2>
          <div className="border-l-2 border-gray-200 pl-4 space-y-3">
            {education.map(e => (
              <div key={e.id}>
                <div className="font-medium text-gray-900">{e.degree}</div>
                <div className="text-xs text-gray-400">{[e.institution, formatDateRange(e.startDate, e.endDate)].filter(Boolean).join(" · ")}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {skills.length > 0 && (
        <div className="mb-5">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">Skills</h2>
          <div className="flex flex-wrap gap-2">
            {skills.map(s => (
              <span key={s.id} className="text-xs text-gray-600 border border-gray-200 rounded-full px-2.5 py-0.5">{s.name}</span>
            ))}
          </div>
        </div>
      )}

      {projects.length > 0 && (
        <div className="mb-5">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">Projects</h2>
          <div className="border-l-2 border-gray-200 pl-4 space-y-3">
            {projects.map(pr => (
              <div key={pr.id}>
                <div className="font-medium text-gray-900">{pr.name}</div>
                <div className="text-xs text-gray-400">{pr.techStack}</div>
                {pr.description && <p className="text-gray-500 mt-0.5">{pr.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {certifications.length > 0 && (
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">Certifications</h2>
          {certifications.map(c => (
            <div key={c.id} className="text-sm mb-1">{c.name}{c.issuer && ` — ${c.issuer}`}</div>
          ))}
        </div>
      )}
    </div>
  );
};

/* ═══════════════════════════════════════════
   4. EXECUTIVE — Two-column, sidebar layout
   ═══════════════════════════════════════════ */
export const ExecutiveTemplate = ({ data }: { data: ResumeData }) => {
  const { personal: p, education, experience, skills, projects, certifications } = data;
  return (
    <div className="bg-white min-h-[1056px] text-[12.5px] leading-relaxed flex isolate" style={{ fontFamily: "'Segoe UI', Tahoma, sans-serif", width: "100%" }}>
      {/* Sidebar */}
      <div className="resume-sidebar w-[35%] bg-slate-800 text-white p-6">
        <div className="mb-6">
          <div className="w-16 h-16 rounded-full bg-slate-600 flex items-center justify-center text-2xl font-bold mb-3">
            {(p.fullName || "?").charAt(0).toUpperCase()}
          </div>
          <h1 className="text-lg font-bold leading-tight">{p.fullName || "Your Name"}</h1>
        </div>

        {/* Contact */}
        <div className="mb-6">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 border-b border-slate-600 pb-1">Contact</h2>
          <div className="space-y-1.5 text-xs text-slate-300">
            {p.email && <div className="flex items-center gap-1.5"><Mail className="w-3 h-3 text-slate-400" />{p.email}</div>}
            {p.phone && <div className="flex items-center gap-1.5"><Phone className="w-3 h-3 text-slate-400" />{p.phone}</div>}
            {p.linkedin && <div className="flex items-center gap-1.5"><Linkedin className="w-3 h-3 text-slate-400" />{p.linkedin}</div>}
            {p.github && <div className="flex items-center gap-1.5"><Github className="w-3 h-3 text-slate-400" />{p.github}</div>}
            {p.portfolio && <div className="flex items-center gap-1.5"><Globe className="w-3 h-3 text-slate-400" />{p.portfolio}</div>}
          </div>
        </div>

        {/* Skills */}
        {skills.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 border-b border-slate-600 pb-1">Skills</h2>
            <div className="space-y-2">
              {skills.map(s => (
                <div key={s.id}>
                  <div className="flex justify-between text-xs mb-0.5">
                    <span className="text-slate-200">{s.name}</span>
                  </div>
                  <div className="h-1 bg-slate-600 rounded-full overflow-hidden">
                    <div className="h-full rounded-full bg-emerald-400" style={{ width: s.level === "Expert" ? "100%" : s.level === "Intermediate" ? "66%" : "33%" }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Certifications */}
        {certifications.length > 0 && (
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 border-b border-slate-600 pb-1">Certifications</h2>
            {certifications.map(c => (
              <div key={c.id} className="mb-2">
                <div className="text-xs font-semibold text-slate-200">{c.name}</div>
                <div className="text-xs text-slate-400">{c.issuer}{c.date && ` · ${formatDate(c.date)}`}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6">
        {p.summary && (
          <div className="mb-5">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700 mb-2 border-b border-slate-200 pb-1">Profile</h2>
            <p className="text-gray-600 text-sm">{p.summary}</p>
          </div>
        )}

        {experience.length > 0 && (
          <div className="mb-5">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700 mb-2 border-b border-slate-200 pb-1">Experience</h2>
            {experience.map(e => (
              <div key={e.id} className="mb-4">
                <div className="flex justify-between items-baseline">
                  <h3 className="font-bold text-slate-800">{e.role}</h3>
                  <span className="text-xs text-gray-400 whitespace-nowrap">{formatDateRange(e.startDate, e.endDate)}</span>
                </div>
                <div className="text-xs text-emerald-600 font-medium">{e.company}</div>
                {e.description && <p className="text-gray-600 mt-1 whitespace-pre-line">{e.description}</p>}
              </div>
            ))}
          </div>
        )}

        {education.length > 0 && (
          <div className="mb-5">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700 mb-2 border-b border-slate-200 pb-1">Education</h2>
            {education.map(e => (
              <div key={e.id} className="mb-3">
                <div className="flex justify-between items-baseline">
                  <h3 className="font-bold text-slate-800">{e.degree}</h3>
                  <span className="text-xs text-gray-400 whitespace-nowrap">{formatDateRange(e.startDate, e.endDate)}</span>
                </div>
                <div className="text-xs text-emerald-600 font-medium">{e.institution}</div>
                {e.description && <p className="text-gray-600 mt-1">{e.description}</p>}
              </div>
            ))}
          </div>
        )}

        {projects.length > 0 && (
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700 mb-2 border-b border-slate-200 pb-1">Projects</h2>
            {projects.map(pr => (
              <div key={pr.id} className="mb-3">
                <div className="font-bold text-slate-800">{pr.name}{pr.techStack && <span className="font-normal text-xs text-gray-400 ml-1">({pr.techStack})</span>}</div>
                {pr.description && <p className="text-gray-600 mt-0.5">{pr.description}</p>}
                {pr.githubLink && <a href={pr.githubLink} className="text-emerald-600 text-xs hover:underline">{pr.githubLink}</a>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════
   5. CREATIVE — Colorful accent with bold header
   ═══════════════════════════════════════════ */
export const CreativeTemplate = ({ data }: { data: ResumeData }) => {
  const { personal: p, education, experience, skills, projects, certifications } = data;
  return (
    <div className="bg-white text-gray-800 min-h-[1056px] text-[13px] leading-relaxed" style={{ fontFamily: "'Poppins', 'Segoe UI', sans-serif", width: "100%" }}>
      {/* Gradient Header */}
      <div className="px-8 py-6" style={{ background: "linear-gradient(135deg, #6366f1 0%, #3b82f6 50%, #06b6d4 100%)" }}>
        <h1 className="text-2xl font-bold text-white">{p.fullName || "Your Name"}</h1>
        {p.summary && <p className="text-white/80 mt-1 text-sm">{p.summary}</p>}
        <div className="flex flex-wrap gap-3 mt-3 text-xs text-white/70">
          {p.email && <span className="flex items-center gap-1 bg-white/10 rounded-full px-2.5 py-0.5"><Mail className="w-3 h-3" />{p.email}</span>}
          {p.phone && <span className="flex items-center gap-1 bg-white/10 rounded-full px-2.5 py-0.5"><Phone className="w-3 h-3" />{p.phone}</span>}
          {p.linkedin && <span className="flex items-center gap-1 bg-white/10 rounded-full px-2.5 py-0.5"><Linkedin className="w-3 h-3" />{p.linkedin}</span>}
          {p.github && <span className="flex items-center gap-1 bg-white/10 rounded-full px-2.5 py-0.5"><Github className="w-3 h-3" />{p.github}</span>}
          {p.portfolio && <span className="flex items-center gap-1 bg-white/10 rounded-full px-2.5 py-0.5"><Globe className="w-3 h-3" />{p.portfolio}</span>}
        </div>
      </div>

      <div className="p-8">
        {experience.length > 0 && (
          <div className="mb-6">
            <h2 className="text-sm font-bold text-indigo-600 mb-3 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-indigo-500 rounded" />Experience
            </h2>
            {experience.map(e => (
              <div key={e.id} className="mb-4 pl-4 border-l-2 border-indigo-100">
                <div className="flex justify-between items-baseline">
                  <h3 className="font-semibold text-gray-900">{e.role}</h3>
                  <span className="text-xs text-gray-400 whitespace-nowrap bg-gray-50 rounded-full px-2 py-0.5">{formatDateRange(e.startDate, e.endDate)}</span>
                </div>
                <div className="text-xs text-indigo-500 font-medium">{e.company}</div>
                {e.description && <p className="text-gray-600 mt-1 whitespace-pre-line">{e.description}</p>}
              </div>
            ))}
          </div>
        )}

        {education.length > 0 && (
          <div className="mb-6">
            <h2 className="text-sm font-bold text-indigo-600 mb-3 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-indigo-500 rounded" />Education
            </h2>
            {education.map(e => (
              <div key={e.id} className="mb-3 pl-4 border-l-2 border-indigo-100">
                <div className="flex justify-between items-baseline">
                  <h3 className="font-semibold text-gray-900">{e.degree}</h3>
                  <span className="text-xs text-gray-400 whitespace-nowrap">{formatDateRange(e.startDate, e.endDate)}</span>
                </div>
                <div className="text-xs text-indigo-500 font-medium">{e.institution}</div>
                {e.description && <p className="text-gray-600 mt-1">{e.description}</p>}
              </div>
            ))}
          </div>
        )}

        {skills.length > 0 && (
          <div className="mb-6">
            <h2 className="text-sm font-bold text-indigo-600 mb-3 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-indigo-500 rounded" />Skills
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {skills.map(s => (
                <span key={s.id} className="px-2.5 py-1 rounded-full text-xs font-medium" style={{
                  background: s.level === "Expert" ? "linear-gradient(135deg, #6366f1, #3b82f6)" : s.level === "Intermediate" ? "#eef2ff" : "#f8fafc",
                  color: s.level === "Expert" ? "white" : s.level === "Intermediate" ? "#4f46e5" : "#64748b",
                }}>{s.name}</span>
              ))}
            </div>
          </div>
        )}

        {projects.length > 0 && (
          <div className="mb-6">
            <h2 className="text-sm font-bold text-indigo-600 mb-3 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-indigo-500 rounded" />Projects
            </h2>
            {projects.map(pr => (
              <div key={pr.id} className="mb-3 pl-4 border-l-2 border-indigo-100">
                <div className="font-semibold text-gray-900">{pr.name}{pr.techStack && <span className="font-normal text-xs text-gray-400 ml-1">({pr.techStack})</span>}</div>
                {pr.description && <p className="text-gray-600 mt-0.5">{pr.description}</p>}
                {pr.githubLink && <a href={pr.githubLink} className="text-indigo-500 text-xs hover:underline">{pr.githubLink}</a>}
              </div>
            ))}
          </div>
        )}

        {certifications.length > 0 && (
          <div>
            <h2 className="text-sm font-bold text-indigo-600 mb-3 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-indigo-500 rounded" />Certifications
            </h2>
            {certifications.map(c => (
              <div key={c.id} className="mb-1.5 pl-4 border-l-2 border-indigo-100">
                <span className="font-semibold text-gray-900">{c.name}</span>{c.issuer && <span className="text-gray-500"> — {c.issuer}</span>}
                {c.date && <span className="text-xs text-gray-400 ml-1">({formatDate(c.date)})</span>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════
   6. DEVELOPER — Monospace, terminal-inspired
   ═══════════════════════════════════════════ */
export const DeveloperTemplate = ({ data }: { data: ResumeData }) => {
  const { personal: p, education, experience, skills, projects, certifications } = data;
  return (
    <div className="bg-white text-gray-800 p-8 min-h-[1056px] text-[12.5px] leading-relaxed" style={{ fontFamily: "'JetBrains Mono', 'Fira Code', 'Consolas', monospace", width: "100%" }}>
      {/* Header */}
      <div className="mb-5 pb-4 border-b border-gray-200">
        <div className="text-xs text-emerald-600 mb-1">// resume.ts</div>
        <h1 className="text-xl font-bold text-gray-900">
          <span className="text-blue-500">const</span> developer = <span className="text-amber-600">"{p.fullName || "Your Name"}"</span>;
        </h1>
        {p.summary && <p className="text-gray-500 mt-1 text-sm pl-4 border-l-2 border-emerald-300 italic">// {p.summary}</p>}
        <div className="flex flex-wrap gap-3 mt-3 text-xs text-gray-500">
          {p.email && <span className="bg-gray-50 rounded px-2 py-0.5 border border-gray-100">{p.email}</span>}
          {p.phone && <span className="bg-gray-50 rounded px-2 py-0.5 border border-gray-100">{p.phone}</span>}
          {p.linkedin && <span className="bg-gray-50 rounded px-2 py-0.5 border border-gray-100">{p.linkedin}</span>}
          {p.github && <span className="bg-emerald-50 text-emerald-700 rounded px-2 py-0.5 border border-emerald-100">{p.github}</span>}
          {p.portfolio && <span className="bg-gray-50 rounded px-2 py-0.5 border border-gray-100">{p.portfolio}</span>}
        </div>
      </div>

      {experience.length > 0 && (
        <div className="mb-5">
          <h2 className="text-xs font-bold text-gray-400 mb-2"><span className="text-blue-500">interface</span> <span className="text-amber-600">Experience</span> {"{"}</h2>
          {experience.map(e => (
            <div key={e.id} className="mb-3 pl-4">
              <div className="flex justify-between items-baseline">
                <div><span className="text-emerald-600 font-semibold">{e.role}</span> <span className="text-gray-400">@</span> <span className="text-blue-600">{e.company}</span></div>
                <span className="text-xs text-gray-400">{formatDateRange(e.startDate, e.endDate, "→")}</span>
              </div>
              {e.description && <p className="text-gray-600 mt-0.5 whitespace-pre-line">{e.description}</p>}
            </div>
          ))}
          <div className="text-xs text-gray-400">{"}"}</div>
        </div>
      )}

      {education.length > 0 && (
        <div className="mb-5">
          <h2 className="text-xs font-bold text-gray-400 mb-2"><span className="text-blue-500">interface</span> <span className="text-amber-600">Education</span> {"{"}</h2>
          {education.map(e => (
            <div key={e.id} className="mb-2 pl-4">
              <div className="flex justify-between items-baseline">
                <span className="font-semibold text-gray-800">{e.degree}</span>
                <span className="text-xs text-gray-400">{formatDateRange(e.startDate, e.endDate, "→")}</span>
              </div>
              <div className="text-xs text-blue-600">{e.institution}</div>
            </div>
          ))}
          <div className="text-xs text-gray-400">{"}"}</div>
        </div>
      )}

      {skills.length > 0 && (
        <div className="mb-5">
          <h2 className="text-xs font-bold text-gray-400 mb-2"><span className="text-blue-500">const</span> <span className="text-amber-600">skills</span> = [</h2>
          <div className="flex flex-wrap gap-1.5 pl-4">
            {skills.map(s => (
              <span key={s.id} className={`px-2 py-0.5 rounded text-xs border ${
                s.level === "Expert" ? "bg-emerald-50 text-emerald-700 border-emerald-200" :
                s.level === "Intermediate" ? "bg-blue-50 text-blue-700 border-blue-200" :
                "bg-gray-50 text-gray-600 border-gray-200"
              }`}>"{s.name}"</span>
            ))}
          </div>
          <div className="text-xs text-gray-400 mt-1">];</div>
        </div>
      )}

      {projects.length > 0 && (
        <div className="mb-5">
          <h2 className="text-xs font-bold text-gray-400 mb-2"><span className="text-blue-500">const</span> <span className="text-amber-600">projects</span> = {"{"}</h2>
          {projects.map(pr => (
            <div key={pr.id} className="mb-3 pl-4">
              <div><span className="text-emerald-600 font-semibold">{pr.name}</span>{pr.techStack && <span className="text-gray-400 text-xs ml-1">// {pr.techStack}</span>}</div>
              {pr.description && <p className="text-gray-600 mt-0.5">{pr.description}</p>}
              {pr.githubLink && <a href={pr.githubLink} className="text-blue-500 text-xs hover:underline">→ {pr.githubLink}</a>}
            </div>
          ))}
          <div className="text-xs text-gray-400">{"};"}</div>
        </div>
      )}

      {certifications.length > 0 && (
        <div>
          <h2 className="text-xs font-bold text-gray-400 mb-2"><span className="text-blue-500">const</span> <span className="text-amber-600">certs</span> = [</h2>
          {certifications.map(c => (
            <div key={c.id} className="mb-1 pl-4 text-xs">
              <span className="text-gray-800">"{c.name}"</span>{c.issuer && <span className="text-gray-400"> // {c.issuer}</span>}
              {c.date && <span className="text-gray-400 ml-1">({formatDate(c.date)})</span>}
            </div>
          ))}
          <div className="text-xs text-gray-400">];</div>
        </div>
      )}
    </div>
  );
};

/* ─── Template registry ─── */
const templates: Record<string, React.ComponentType<{ data: ResumeData }>> = {
  modern: ModernTemplate,
  classic: ClassicTemplate,
  minimal: MinimalTemplate,
  executive: ExecutiveTemplate,
  creative: CreativeTemplate,
  developer: DeveloperTemplate,
};

export const ResumePreview = ({ data }: { data: ResumeData }) => {
  const Template = templates[data.selectedTemplate] || ModernTemplate;
  const stack = getFontStack(data.font);
  if (!stack) return <Template data={data} />;
  return (
    <div className="resume-font" style={{ "--resume-font": stack } as CSSProperties}>
      <Template data={data} />
    </div>
  );
};

export default ResumePreview;
