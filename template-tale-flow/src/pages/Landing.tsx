import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { FontPicker } from "@/components/FontPicker";
import { ScaledResume } from "@/components/ScaledResume";
import { useResume } from "@/context/ResumeContext";
import { sampleResume } from "@/data/sampleResume";
import { templates } from "@/data/templates";

const steps = [
  { title: "Fill in your details", desc: "Add your experience, education, skills and projects. Pick a font at the side and watch the page update." },
  { title: "Polish the wording", desc: "Let AI tidy up your summary and descriptions, then compare both versions side by side." },
  { title: "Download the PDF", desc: "Switch templates whenever you like, then save your resume in one click." },
];

// Real results from the app's AI. "mark" is the part to highlight.
const rewrites = [
  { section: "Experience", before: "made 12 web pages for clients", mark: "Developed", after: " 12 client web pages." },
  { section: "Education", before: "studied computer science, did a final project on web apps", mark: "Studied Computer Science and completed", after: " a final project focused on web application development." },
  { section: "Project", before: "app where you can add and remove tasks", mark: "Created a React-based Todo application", after: " enabling users to add and remove tasks." },
];

const Landing = () => {
  const [style, setStyle] = useState("modern");
  const [font, setFont] = useState("original");
  const { setTemplate } = useResume();
  const navigate = useNavigate();

  const startWith = (template: string) => {
    setTemplate(template);
    navigate("/builder");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main>
        {/* Hero */}
        <section className="px-4 pt-28 pb-16 lg:pt-36 lg:pb-24">
          <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
            <div>
              <h1 className="isolate font-display text-[2.75rem] font-bold leading-[1.05] sm:text-6xl lg:text-[3.75rem]">
                Write your resume. Let AI <span className="marker">polish it.</span>
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
                Pick a template, fill in your details and watch the page take shape. When the wording feels rough, AI
                works from what you wrote, and you check every change before it goes in.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="h-12 rounded-xl px-7 text-base">
                  <Link to="/builder">
                    Build my resume <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="h-12 rounded-xl bg-transparent px-7 text-base">
                  <Link to="/#templates">See templates</Link>
                </Button>
              </div>
              <p className="mt-5 text-sm text-muted-foreground">Free, with no sign-up.</p>
            </div>

            <div className="mx-auto w-full min-w-0 max-w-xl lg:max-w-none">
              <div className="grid gap-6 sm:grid-cols-[minmax(0,1fr)_8rem]">
              <div className="paper-stack">
                <ScaledResume
                  key={style}
                  data={{ ...sampleResume, selectedTemplate: style, font }}
                  className="aspect-[650/660] rounded-md shadow-paper animate-fade-in motion-reduce:animate-none"
                />
              </div>
              <FontPicker value={font} onChange={setFont} sideFrom="sm" />
              </div>
              <div role="group" aria-label="Preview a template style" className="mt-6 flex flex-wrap justify-center sm:justify-start gap-1">
                {templates.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    aria-pressed={style === t.id}
                    onClick={() => setStyle(t.id)}
                    className={`rounded-full px-3 py-2 text-sm lg:px-2.5 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                      style === t.id ? "bg-foreground text-background" : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                    }`}
                  >
                    {t.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* AI polish */}
        <section id="ai" className="scroll-mt-16 border-y border-border bg-accent/40 px-4 py-16 lg:py-24">
          <div className="mx-auto max-w-6xl">
            <h2 className="max-w-2xl font-display text-3xl font-bold sm:text-4xl">Rough notes in, clear lines out</h2>
            <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
              Only your summary and descriptions are rewritten. Job titles, dates, skills and contact details stay exactly
              as you typed them.
            </p>

            <div className="mt-10 divide-y divide-border border-t border-border">
              {rewrites.map((r) => (
                <div key={r.section} className="grid gap-3 py-7 md:grid-cols-[7rem_1fr_1.3fr] md:gap-8">
                  <h3 className="text-sm font-medium text-muted-foreground md:pt-1">{r.section}</h3>
                  <p className="text-lg leading-snug text-muted-foreground">
                    <span className="sr-only">You wrote: </span>
                    {r.before}
                  </p>
                  <p className="isolate text-xl font-medium leading-snug">
                    <span className="sr-only">AI version: </span>
                    <span className="marker">{r.mark}</span>
                    {r.after}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Templates */}
        <section id="templates" className="scroll-mt-16 px-4 py-16 lg:py-24">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-display text-3xl font-bold sm:text-4xl">Start with a template</h2>
            <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
              All six are free. You can switch at any time without retyping anything.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-8 sm:gap-y-12 lg:grid-cols-3">
              {templates.map((t) => (
                <div key={t.id} className="group relative">
                  <ScaledResume
                    data={{ ...sampleResume, selectedTemplate: t.id }}
                    className="aspect-[650/760] rounded-md shadow-paper transition-transform duration-300 group-hover:-translate-y-1.5 motion-reduce:transform-none"
                  />
                  <h3 className="mt-4 text-base">
                    <button
                      type="button"
                      onClick={() => startWith(t.id)}
                      className="font-semibold after:absolute after:inset-0 after:rounded-md group-hover:text-accent-foreground focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-ring focus-visible:after:ring-offset-4 focus-visible:after:ring-offset-background"
                    >
                      <span className="sr-only">Start with </span>
                      {t.name}
                    </button>
                  </h3>
                  <p className="mt-1 hidden text-sm text-muted-foreground sm:block">{t.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="scroll-mt-16 border-t border-border px-4 py-16 lg:py-24">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-display text-3xl font-bold sm:text-4xl">From blank page to PDF</h2>
            <ol className="mt-10 grid gap-10 md:grid-cols-3">
              {steps.map((s, i) => (
                <li key={s.title}>
                  <span aria-hidden="true" className="font-display text-5xl font-bold text-accent-foreground">{i + 1}</span>
                  <h3 className="mt-3 text-lg">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{s.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Closing call to action */}
        <section className="px-4 pb-16 lg:pb-24">
          <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 rounded-2xl bg-ink px-6 py-12 text-white sm:px-12 md:flex-row md:items-center md:justify-between lg:py-16">
            <div>
              <h2 className="font-display text-3xl font-bold sm:text-4xl">Your next resume starts here</h2>
              <p className="mt-3 text-white/70">Every template, AI polish and PDF download is free.</p>
            </div>
            <Button asChild size="lg" className="h-12 shrink-0 rounded-xl bg-highlight px-7 text-base text-ink hover:bg-highlight/90">
              <Link to="/builder">
                Build my resume <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Landing;
