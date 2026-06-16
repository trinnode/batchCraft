import Link from "next/link"

export default function DocsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <Link
        href="/"
        className="mb-8 inline-flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        Back to home
      </Link>

      <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Documentation</h1>
      <p className="mt-2 text-lg text-slate-600 dark:text-slate-400">
        Everything you need to know about using BatchCraft.
      </p>

      <nav className="mt-10 space-y-2">
        {sections.map(s => (
          <a key={s.id} href={`#${s.id}`} className="block text-sm text-indigo-600 hover:text-indigo-500 dark:text-indigo-400">
            {s.title}
          </a>
        ))}
      </nav>

      {sections.map(s => (
        <section key={s.id} id={s.id} className="mt-12">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">{s.title}</h2>
          {s.content.split("\n\n").map((p, i) => (
            <p key={i} className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-400">{p}</p>
          ))}
        </section>
      ))}

      <div className="mt-16 rounded-2xl border border-slate-200 bg-gradient-to-br from-indigo-50 to-violet-50 p-8 dark:border-slate-800 dark:from-indigo-950/30 dark:to-violet-950/30">
        <h3 className="font-semibold text-slate-900 dark:text-white">Need help?</h3>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Open an issue on our GitHub repository or reach out to your department admin.
        </p>
      </div>
    </div>
  )
}

const sections = [
  {
    id: "getting-started",
    title: "Getting started",
    content:
      "BatchCraft lets you upload a flyer design once, define where text and images should go, then generate personalised copies for hundreds of students in one batch.\n\nYou will need a PNG or JPG of your flyer template and a spreadsheet (Excel or CSV) containing the data for each student. The spreadsheet should have a header row with column names like Name, Department, Photo URL, and any other fields you want to appear on the flyer.",
  },
  {
    id: "creating-a-template",
    title: "Creating a template",
    content:
      "Click Create Template from the dashboard or home page. Upload your base design image. The canvas shows your design with a grid overlay.\n\nDrag to create fields on top of the areas where you want dynamic content to appear. Each field has a type: Text for names and labels, Image for student photos, and Badge for the status badge like Personality of the Day.\n\nConfigure the font, colour, size, and alignment for each text field. Enable auto font size to let long names shrink automatically so they always fit inside the field boundaries.",
  },
  {
    id: "importing-data",
    title: "Importing data",
    content:
      "Export your Google Forms responses as an Excel (.xlsx) or CSV file. Go to the Generate page for your template and upload the file.\n\nAfter upload, the system shows you the column headers from your spreadsheet. For each field on your template, select the matching column from the dropdown. For example, map the Name column to the name field on your template.\n\nIf a column header matches a field label, the system auto-selects it. You can override the mapping if needed.",
  },
  {
    id: "generating-flyers",
    title: "Generating flyers",
    content:
      "After mapping your columns, click Preview Sample to see how the first student's flyer looks. Use the Previous and Next buttons to scroll through different students.\n\nWhen you are happy with the layout, click Generate All to process every student at once. The progress bar shows the queue moving. Each flyer is rendered server-side using your template and the student data.\n\nOnce complete, download individual flyers or click Download All to save every flyer. Completed batches are stored in your Batch History.",
  },
  {
    id: "managing-batches",
    title: "Managing batches",
    content:
      "Every generation creates a batch record. Visit Batches in the navigation to see all your batches. The table shows each batch status (completed, processing, failed), progress, and creation date.\n\nClick View to open a batch detail page. There you see every individual flyer with its status. Failed flyers show an error message. You can download each flyer individually or download the entire batch at once.\n\nBatches stay on your account so you can come back and re-download flyers later.",
  },
  {
    id: "troubleshooting",
    title: "Troubleshooting",
    content:
      "Flyer generation fails: Check that your base image is a valid PNG or JPG under 10 MB. Verify that student photo URLs are publicly accessible (not behind a login). Ensure all mapped columns have data for every row.\n\nText overflows: Enable auto font size on the field. If text still overflows, increase the field width or reduce the base font size.\n\nPhoto not appearing: Confirm the photo URL column contains direct links to image files (ending in .jpg, .png, or .webp). Google Drive links need to be shared publicly.\n\nUpload fails: Make sure your spreadsheet uses the first row for headers. CSV files should use comma delimiters. Max file size is 20 MB.",
  },
]
