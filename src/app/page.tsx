export default function Home() {
  return (
    <main className="min-h-screen bg-[#050816] text-white">
      <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#050816]/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <h2 className="text-lg font-bold text-white">Alpha</h2>

          <div className="hidden gap-8 text-sm text-slate-300 md:flex">
            <a href="#about" className="hover:text-cyan-400">
              About
            </a>

            <a href="#projects" className="hover:text-cyan-400">
              Projects
            </a>

            <a href="#skills" className="hover:text-cyan-400">
              Skills
            </a>

            <a href="#experience" className="hover:text-cyan-400">
              Experience
            </a>

            <a href="#contact" className="hover:text-cyan-400">
              Contact
            </a>
          </div>
        </div>
      </nav>

      <section className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-cyan-400">
          BI Engineer Portfolio
        </p>

        <h1 className="max-w-4xl text-5xl font-bold leading-tight md:text-7xl">
          I turn raw data into clear business insights.
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-slate-300">
          Specialized in SQL, Power BI, MicroStrategy and enterprise reporting.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-full bg-cyan-400 px-6 py-3 font-semibold text-black"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="rounded-full border border-white/20 px-6 py-3 text-white"
          >
            Contact Me
          </a>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-cyan-400">
              About Me
            </p>

            <h2 className="text-4xl font-bold">
              Turning data into actionable insights.
            </h2>
          </div>

          <div>
            <p className="text-lg leading-8 text-slate-300">
              BI Engineer with experience in banking and enterprise reporting
              environments. Specialized in SQL, Power BI, MicroStrategy and
              reporting automation to support data-driven business decisions.
            </p>
          </div>
        </div>
      </section>

      <section id="skills" className="mx-auto max-w-6xl px-6 py-24">
        <div className="mb-12">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-cyan-400">
            Skills
          </p>

          <h2 className="text-4xl font-bold">
            Tools & Technologies
          </h2>
        </div>

        <div className="flex flex-wrap gap-4">
          {[
            "SQL",
            "Python",
            "Power BI",
            "MicroStrategy",
            "SSIS",
            "Talend",
            "Monarch",
            "Excel",
            "PostgreSQL",
            "Tableau",
            "Git",
            "Business Intelligence",
            "Data Visualization",
            "Reporting Automation",
          ].map((skill) => (
            <div
              key={skill}
              className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-slate-300 backdrop-blur transition hover:border-cyan-400 hover:text-cyan-400"
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-6xl px-6 py-24">
        <div className="mb-12">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-cyan-400">
            Projects
          </p>

          <h2 className="text-4xl font-bold">
            Featured Projects
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur transition hover:border-cyan-400/40">
            <p className="mb-4 text-sm text-cyan-400">
              SQL • Monarch • Automation
            </p>

            <h3 className="mb-4 text-2xl font-bold">
              Financial Reconciliation Automation
            </h3>

            <p className="leading-7 text-slate-300">
              Automated accounting reconciliation workflows for banking savings
              departments using Monarch and SQL Server.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur transition hover:border-cyan-400/40">
            <p className="mb-4 text-sm text-cyan-400">
              BI • Migration • MicroStrategy
            </p>

            <h3 className="mb-4 text-2xl font-bold">
              Enterprise BI Migration
            </h3>

            <p className="leading-7 text-slate-300">
              Participated in enterprise BI migration projects including SQL
              refactoring and reporting modernization.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur transition hover:border-cyan-400/40">
            <p className="mb-4 text-sm text-cyan-400">
              Power BI • Banking • Dashboard
            </p>

            <h3 className="mb-4 text-2xl font-bold">
              Interactive Banking Dashboard
            </h3>

            <p className="leading-7 text-slate-300">
              Built and maintained Power BI dashboards for KPI monitoring and
              business reporting.
            </p>
          </div>

          <div className="rounded-3xl border border-cyan-400/20 bg-cyan-400/5 p-8 backdrop-blur transition hover:border-cyan-400">
            <p className="mb-4 text-sm text-cyan-400">
              Current Mission • BI Consulting
            </p>

            <h3 className="mb-4 text-2xl font-bold">
              BI Consultant — CATS
            </h3>

            <p className="leading-7 text-slate-300">
              Currently working on BI and reporting solutions focused on data
              transformation and enterprise analytics.
            </p>
          </div>
        </div>
      </section>

      <section id="experience" className="mx-auto max-w-6xl px-6 py-24">
        <div className="mb-12">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-cyan-400">
            Experience
          </p>

          <h2 className="text-4xl font-bold">
            Professional Journey
          </h2>
        </div>

        <div className="space-y-6">
          {[
            {
              role: "BI Consultant",
              company: "CATS",
              period: "Oct 2024 — Present",
            },
            {
              role: "BI Engineer",
              company: "Crédit Agricole Provence",
              period: "Mar 2019 — Jul 2024",
            },
            {
              role: "Power BI Developer",
              company: "AXA Banque",
              period: "Sep 2018 — Feb 2019",
            },
          ].map((experience) => (
            <div
              key={experience.company}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur"
            >
              <div className="flex flex-col justify-between gap-4 md:flex-row">
                <div>
                  <h3 className="text-2xl font-bold">
                    {experience.role}
                  </h3>

                  <p className="mt-1 text-cyan-400">
                    {experience.company}
                  </p>
                </div>

                <p className="text-sm text-slate-400">
                  {experience.period}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        id="contact"
        className="mx-auto max-w-4xl px-6 py-24 text-center"
      >
        <p className="mb-3 text-sm uppercase tracking-[0.3em] text-cyan-400">
          Contact
        </p>

        <h2 className="text-4xl font-bold">
          Let’s work together
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
          Open to BI Engineering, Data Analyst and consulting opportunities.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="mailto:yourmail@gmail.com"
            className="rounded-full bg-cyan-400 px-6 py-3 font-semibold text-black"
          >
            Send Email
          </a>

          <a
            href="https://www.linkedin.com"
            target="_blank"
            className="rounded-full border border-white/20 px-6 py-3"
          >
            LinkedIn
          </a>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-sm text-slate-500">
        © 2026 Alpha — BI Engineer Portfolio
      </footer>
    </main>
  );
}