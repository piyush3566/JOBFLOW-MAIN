import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const link = "text-accent-foreground underline underline-offset-4";

const Privacy = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <main className="mx-auto max-w-2xl space-y-10 px-4 pb-20 pt-32 leading-relaxed">
      <div>
        <h1 className="font-display text-4xl font-bold sm:text-5xl">Privacy</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          JobFlow has no accounts, and your resume is saved in your own browser. The main exception is the AI feature,
          explained below.
        </p>
      </div>

      <section>
        <h2 className="text-xl">Where your resume is kept</h2>
        <p className="mt-2 text-muted-foreground">
          What you type is saved in this browser's local storage so it's still there when you come back. The PDF is also
          made in your browser. Anyone who uses the same browser can see your saved resume. To delete it, press
          Clear my data in the builder. If you use Save a copy, the file you download contains everything you typed, so
          keep it somewhere safe.
        </p>
      </section>

      <section>
        <h2 className="text-xl">What happens when you use AI</h2>
        <p className="mt-2 text-muted-foreground">
          Nothing is sent for AI polishing until you press the button to generate it. Your browser then sends your resume
          to our server, which passes these parts to an AI provider called Groq:
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>your summary and descriptions</li>
          <li>the job title and company, degree and school, or project name and tools that go with each description</li>
        </ul>
        <p className="mt-3 text-muted-foreground">
          The name and contact fields are not passed to Groq, but anything you write inside a summary or description is.
          We don't save your resume on our server. Groq handles the text under its{" "}
          <a className={link} href="https://groq.com/privacy-policy" target="_blank" rel="noreferrer">own privacy policy</a>.
        </p>
      </section>

      <section>
        <h2 className="text-xl">Other services</h2>
        <p className="mt-2 text-muted-foreground">
          The site is hosted by Vercel and loads its fonts from Google. Like most web services, they receive technical
          details such as your IP address when you visit.
        </p>
      </section>

      <section>
        <h2 className="text-xl">Questions</h2>
        <p className="mt-2 text-muted-foreground">
          Open an issue on{" "}
          <a className={link} href="https://github.com/piyush3566/JOBFLOW-MAIN/issues" target="_blank" rel="noreferrer">GitHub</a>.
          Issues are public, so please don't include personal details.
        </p>
      </section>
    </main>
    <Footer />
  </div>
);

export default Privacy;
