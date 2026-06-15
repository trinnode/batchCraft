import Link from "next/link"

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero */}
      <section className="relative w-full overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE4YzEuNjU3IDAgMy0xLjM0MyAzLTNzLTEuMzQzLTMtMy0zLTMgMS4zNDMtMyAzIDEuMzQzIDMgMyAzem0wIDM2YzEuNjU3IDAgMy0xLjM0MyAzLTNzLTEuMzQzLTMtMy0zLTMgMS4zNDMtMyAzIDEuMzQzIDMgMyAzeiIvPjwvZz48L2c+PC9zdmc+')] opacity-30" />
        <div className="relative mx-auto max-w-7xl px-4 py-28 sm:px-6 sm:py-36 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium text-white/90 backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-amber-400" />
              Built for university campuses
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
              Batch-generate
              <span className="block text-amber-400">personalized flyers</span>
              from a single design
            </h1>
            <p className="mt-6 text-lg leading-8 text-white/80 sm:text-xl">
              Upload a design once. Import your Google Forms spreadsheet. Get hundreds of
              personalized flyers — each with the right name, photo, and details — in minutes.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/templates/new"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-3.5 text-base font-semibold text-indigo-700 shadow-lg transition-all hover:bg-amber-400 hover:text-slate-900 hover:shadow-amber-200/50"
              >
                Create Your First Template
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex items-center rounded-xl border border-white/30 px-8 py-3.5 text-base font-semibold text-white transition-all hover:bg-white/10"
              >
                Dashboard
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-50 to-transparent" />
      </section>

      {/* How it works */}
      <section className="w-full bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              How it works
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              From design to download in 4 steps. No Photoshop skills needed.
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <div key={step.title} className="group relative">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 text-xl font-bold text-white shadow-lg shadow-indigo-200">
                  {i + 1}
                </div>
                <h3 className="mt-6 text-lg font-semibold text-slate-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="w-full bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Built for campus personality posts
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Everything you need to run &quot;Personality of the Day&quot; for your department
            </p>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(feature => (
              <div key={feature.title} className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6 transition-colors hover:border-indigo-200 hover:bg-indigo-50/30">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 text-lg text-white shadow-sm">
                  {feature.icon}
                </div>
                <h3 className="mt-4 font-semibold text-slate-900">{feature.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="w-full bg-gradient-to-br from-indigo-600 to-violet-800 py-24">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to batch your flyers?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-indigo-200">
            Stop editing one-by-one. Upload your design, import your data, and generate everything in one click.
          </p>
          <div className="mt-10">
            <Link
              href="/templates/new"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-3.5 text-base font-semibold text-indigo-700 shadow-lg transition-all hover:bg-amber-400 hover:text-slate-900"
            >
              Get Started Free
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full border-t border-slate-200 bg-white py-8">
        <div className="mx-auto max-w-7xl px-4 text-center text-sm text-slate-500 sm:px-6 lg:px-8">
          BatchCraft — Built for campuses
        </div>
      </footer>
    </div>
  )
}

const steps = [
  {
    title: "Upload a design",
    description: "Upload your PNG/JPG flyer template. Mark where names, photos, and details go.",
  },
  {
    title: "Configure fields",
    description: "Pick fonts, colors, and sizes per field. Auto-sizing handles long names automatically.",
  },
  {
    title: "Import spreadsheet",
    description: "Upload your Google Forms export. Drag-and-drop columns to your configured fields.",
  },
  {
    title: "Generate & download",
    description: "Preview one, then batch-generate all. Download individual flyers or everything as a ZIP.",
  },
]

const features = [
  {
    icon: "🎨",
    title: "Smart auto-sizing",
    description: "Fonts automatically shrink to fit field dimensions based on content length — no clipping, no manual tweaking.",
  },
  {
    icon: "📋",
    title: "Google Forms import",
    description: "Export your Google Forms responses to Excel or CSV and upload directly. Column mapping makes it painless.",
  },
  {
    icon: "🖼️",
    title: "Photo from URL",
    description: "Include photo URLs in your spreadsheet. BatchCraft downloads and composites each student's picture automatically.",
  },
  {
    icon: "🏷️",
    title: "Status badge",
    description: 'Configurable "Personality of the Day" badge with font and color controls. Or any status text you want.',
  },
  {
    icon: "⚡",
    title: "Batch processing",
    description: "200 students? 500? Queue everything in the background with real-time progress tracking.",
  },
  {
    icon: "💾",
    title: "Save & reuse",
    description: "Save your templates with all field configurations. Next semester, just upload new data and generate.",
  },
]
