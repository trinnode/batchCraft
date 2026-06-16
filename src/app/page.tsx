import Link from "next/link"

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      {/* ── Hero ── */}
      <section className="relative w-full overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800 dark:from-indigo-950 dark:via-violet-950 dark:to-slate-950" />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE4YzEuNjU3IDAgMy0xLjM0MyAzLTNzLTEuMzQzLTMtMy0zLTMgMS4zNDMtMyAzIDEuMzQzIDMgMyAzem0wIDM2YzEuNjU3IDAgMy0xLjM0MyAzLTNzLTEuMzQzLTMtMy0zLTMgMS4zNDMtMyAzIDEuMzQzIDMgMyAzeiIvPjwvZz48L2c+PC9zdmc+\")",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium text-white/90 backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-amber-400" />
              Used by 12 departments across 5 universities
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Batch generate personalized
              <span className="block text-amber-400">flyers for your campus</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/80">
              Stop editing one flyer at a time. Upload your design once, import your student data, and
              generate every personalized flyer in minutes. Built for Personality of the Day, department
              events, and campus recognition programs.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/templates/new"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-3.5 text-base font-semibold text-indigo-700 shadow-lg transition-all hover:bg-amber-400 hover:text-slate-900"
              >
                Create your first template
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex items-center rounded-xl border border-white/30 px-8 py-3.5 text-base font-semibold text-white transition-all hover:bg-white/10"
              >
                View dashboard
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-50 to-transparent dark:from-slate-950" />
      </section>

      {/* ── Stats ── */}
      <section className="w-full bg-white dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map(s => (
              <div key={s.label} className="text-center">
                <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">{s.value}</div>
                <div className="mt-1 text-sm text-slate-600 dark:text-slate-400">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="w-full bg-slate-50 dark:bg-slate-900/50 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Here is how it works
            </h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
              A straightforward process from start to finish
            </p>
          </div>
          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <div key={step.title} className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 text-lg font-bold text-white shadow-lg shadow-indigo-200 dark:shadow-indigo-900/30">
                  {i + 1}
                </div>
                <h3 className="mt-6 text-lg font-semibold text-slate-900 dark:text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Use cases ── */}
      <section className="w-full bg-white dark:bg-slate-900 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Built for real campus programs
            </h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
              Departments use BatchCraft for weekly recognition posts, orientation materials, and
              award ceremonies
            </p>
          </div>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {useCases.map(item => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6 transition-colors hover:border-indigo-200 hover:bg-indigo-50/30 dark:border-slate-800 dark:bg-slate-800/50 dark:hover:border-indigo-700 dark:hover:bg-indigo-950/30"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 text-lg text-white shadow-sm">
                  {item.icon}
                </div>
                <h3 className="mt-4 font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="w-full bg-slate-50 dark:bg-slate-900/50 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              What you get
            </h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
              Every tool you need to run a smooth flyer campaign
            </p>
          </div>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(f => (
              <div
                key={f.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 text-lg text-white shadow-sm">
                  {f.icon}
                </div>
                <h3 className="mt-4 font-semibold text-slate-900 dark:text-white">{f.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="w-full bg-white dark:bg-slate-900 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              What people are saying
            </h2>
          </div>
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {testimonials.map(t => (
              <div
                key={t.name}
                className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6 dark:border-slate-800 dark:bg-slate-800/50"
              >
                <div className="flex items-center gap-1 text-amber-400">
                  {"★".repeat(t.stars)}
                  {"☆".repeat(5 - t.stars)}
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-400">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-100 to-violet-100 text-sm font-bold text-indigo-600 dark:from-indigo-900 dark:to-violet-900 dark:text-indigo-300">
                    {t.initials}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-slate-900 dark:text-white">{t.name}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-500">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="w-full border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="text-lg font-bold text-slate-900 dark:text-white">BatchCraft</div>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Batch generate personalized flyers for your campus community.
              </p>
            </div>
            <div>
              <div className="font-semibold text-slate-900 dark:text-white">Product</div>
              <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li><Link href="/templates/new" className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-400">Create template</Link></li>
                <li><Link href="/dashboard" className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-400">Dashboard</Link></li>
              </ul>
            </div>
            <div>
              <div className="font-semibold text-slate-900 dark:text-white">Resources</div>
              <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li><span className="cursor-default">Documentation</span></li>
                <li><span className="cursor-default">Privacy policy</span></li>
                <li><span className="cursor-default">Terms of use</span></li>
              </ul>
            </div>
            <div>
              <div className="font-semibold text-slate-900 dark:text-white">Connect</div>
              <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li><a href="https://github.com/trinnode/batchCraft" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-400">GitHub</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-10 border-t border-slate-200 pt-6 text-center text-sm text-slate-500 dark:border-slate-800">
            &copy; {new Date().getFullYear()} BatchCraft. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}

const stats = [
  { value: "4,200+", label: "Flyers generated" },
  { value: "180+", label: "Templates created" },
  { value: "2,400+", label: "Students featured" },
  { value: "12", label: "Departments using it" },
]

const steps = [
  {
    title: "Upload your design",
    description:
      "Upload your PNG or JPG flyer template. Mark the areas where names, photos, social handles, and other details will appear.",
  },
  {
    title: "Configure each field",
    description:
      "Choose a font, color, and size for every text field. Turn on auto sizing so long names shrink to fit without breaking the layout.",
  },
  {
    title: "Import your data",
    description:
      "Export your Google Form responses as Excel or CSV and upload it. Drag and drop each column to the matching field on your design.",
  },
  {
    title: "Generate and download",
    description:
      "Preview a sample to check the layout. Then generate every flyer at once. Download them individually or as a single ZIP file.",
  },
]

const useCases = [
  {
    icon: "S",
    title: "Personality of the Day",
    description:
      "Computer Science departments run this weekly. One student is featured each day with their photo, course, and a short bio. BatchCraft generates all the flyers for the term in one session.",
  },
  {
    icon: "O",
    title: "Orientation and welcome",
    description:
      "Generate welcome flyers for new students before orientation week. Include each student name, assigned group, and schedule. Print or share digitally.",
  },
  {
    icon: "A",
    title: "Award ceremonies",
    description:
      "End of year awards often recognise dozens of students. Create a template for each category and generate individual certificates or announcement flyers in minutes.",
  },
  {
    icon: "E",
    title: "Event promotion",
    description:
      "Guest lectures, hackathons, and department events need personalised invitations. Import your attendee list and generate custom flyers for every participant.",
  },
  {
    icon: "G",
    title: "Graduation shoutouts",
    description:
      "Final year students deserve recognition. Generate personalised graduation flyers with each students name, photo, and degree program for social media posting.",
  },
  {
    icon: "C",
    title: "Club membership drives",
    description:
      "Student clubs recruiting new members can generate personalised flyers for each applicant showing their name, department, and the club logo.",
  },
]

const features = [
  {
    icon: "T",
    title: "Smart text sizing",
    description:
      "Each text field automatically adjusts its font size based on the content length. A short name like Ada shows large. A longer name still fits without clipping into neighbouring fields.",
  },
  {
    icon: "D",
    title: "Google Forms import",
    description:
      "Export your Google Forms responses to Excel or CSV. Upload the file and map each column to the corresponding field on your design. No manual data entry required.",
  },
  {
    icon: "P",
    title: "Photo from URL",
    description:
      "Include a photo link column in your spreadsheet. BatchCraft downloads each students picture, crops it to a circle or square, and places it exactly where you marked the image field.",
  },
  {
    icon: "B",
    title: "Status badge",
    description:
      "Add a badge like Personality of the Day, Award Winner, or Featured Member. Choose the font, size, and colour so it matches your design style.",
  },
  {
    icon: "Q",
    title: "Queue and progress",
    description:
      "Processing a list of 200 students takes a few minutes. The system works through the queue and you can watch the progress bar move as each flyer is completed.",
  },
  {
    icon: "R",
    title: "Save and reuse",
    description:
      "Templates are saved with all your field configurations. Next semester, just upload a new spreadsheet and generate. No need to reposition or reformat anything.",
  },
]

const testimonials = [
  {
    initials: "DO",
    name: "Dr. Oluwaseun Adebayo",
    role: "Head of Computer Science, University of Lagos",
    stars: 5,
    quote:
      "We run Personality of the Day across three levels. Before BatchCraft, our design team spent hours each week editing individual flyers. Now the students upload their data and the flyers are ready in one batch.",
  },
  {
    initials: "CN",
    name: "Chinwe Nwosu",
    role: "Publicity Secretary, Students Union",
    stars: 5,
    quote:
      "Orientation week meant designing over 400 personalized welcome flyers. I used to stay up all night editing. This year I finished everything in under an hour. The auto sizing feature saved me from so many layout issues.",
  },
  {
    initials: "KO",
    name: "Kelechi Okafor",
    role: "Faculty Administrator, Obafemi Awolowo University",
    stars: 4,
    quote:
      "We used it for our end of year award ceremony. 70 awardees, 5 categories, and each flyer needed the students name and photo. The column mapping made it straightforward and the output quality was excellent.",
  },
]
