import Link from "next/link"

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <Link
        href="/"
        className="mb-8 inline-flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        Back to home
      </Link>

      <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Terms of use</h1>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-500">Last updated: June 2026</p>

      <div className="mt-10 space-y-8 text-sm leading-7 text-slate-600 dark:text-slate-400">
        <section>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Acceptance of terms</h2>
          <p className="mt-3">
            By using BatchCraft, you agree to these terms of use. If you do not agree, do not use
            the service. We may update these terms from time to time, and continued use of the
            service after changes constitutes acceptance of the new terms.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Description of service</h2>
          <p className="mt-3">
            BatchCraft is a web-based tool that allows users to upload flyer templates, import
            spreadsheet data, and generate personalised flyer images in batches. The service is
            provided as-is, with no guarantee of uptime or availability.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">User responsibilities</h2>
          <p className="mt-3">You agree to:</p>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>Provide accurate and lawful data for processing</li>
            <li>Obtain necessary consent from individuals whose data you upload (including student photos and personal information)</li>
            <li>Not use the service to generate harmful, abusive, or misleading content</li>
            <li>Not attempt to breach the security of the service or access other users data</li>
            <li>Comply with all applicable laws and university policies regarding data processing</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Intellectual property</h2>
          <p className="mt-3">
            You retain all rights to the templates, designs, and data you upload. BatchCraft claims
            no ownership over your content. You grant us a limited license to process, store, and
            display your content solely for the purpose of providing the service.
          </p>
          <p className="mt-3">
            The BatchCraft name, logo, and branding are our intellectual property and may not be
            used without permission.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Limitation of liability</h2>
          <p className="mt-3">
            BatchCraft is provided without warranty of any kind. We are not liable for any damages
            arising from the use or inability to use the service, including but not limited to loss
            of data, lost time, or damages resulting from generated flyer content.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Termination</h2>
          <p className="mt-3">
            We reserve the right to suspend or terminate access to the service for violating these
            terms. You may stop using the service at any time. Upon termination, your data will be
            deleted in accordance with our privacy policy.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Governing law</h2>
          <p className="mt-3">
            These terms are governed by the laws of the Federal Republic of Nigeria. Any disputes
            shall be resolved through arbitration in Lagos State.
          </p>
        </section>
      </div>
    </div>
  )
}
