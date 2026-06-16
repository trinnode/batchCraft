import Link from "next/link"

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <Link
        href="/"
        className="mb-8 inline-flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        Back to home
      </Link>

      <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Privacy policy</h1>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-500">Last updated: June 2026</p>

      <div className="mt-10 space-y-8 text-sm leading-7 text-slate-600 dark:text-slate-400">
        <section>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Information we collect</h2>
          <p className="mt-3">
            When you sign in with Google, we receive your name, email address, and profile picture.
            This information is used only to identify you within the application and associate your
            templates and batches with your account.
          </p>
          <p className="mt-3">
            When you use BatchCraft, we store the templates you create (including base images and
            field configurations), the data you upload (student names, photos, and other personal
            information), and the generated flyer images. This data is stored securely in our
            database and cloud storage.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">How we use your information</h2>
          <p className="mt-3">
            We use your information solely to provide and improve the BatchCraft service. Specifically:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>Account information is used to authenticate you and display your templates and batches</li>
            <li>Template data is used to render personalised flyers based on your configuration</li>
            <li>Uploaded student data is used only for the batch generation you initiate</li>
            <li>Generated flyers are stored so you can download them later</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Data retention</h2>
          <p className="mt-3">
            We retain your data for as long as you maintain an active account. You can delete
            individual templates, batches, or your entire account at any time. When you delete a
            template, all associated fields and generated flyers are also removed. When you delete
            your account, all your data is permanently erased within 30 days.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Data sharing</h2>
          <p className="mt-3">
            We do not sell your personal information. We do not share your data with third parties
            except as necessary to operate the service (cloud storage providers, database hosting).
            These providers are bound by data processing agreements that prohibit them from using
            your data for any purpose other than providing the service.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Security</h2>
          <p className="mt-3">
            We implement industry-standard security measures including encryption at rest and in
            transit, secure authentication via Google OAuth, and regular security audits. However,
            no online service is completely secure. You are responsible for safeguarding the
            spreadsheet data you upload.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Contact</h2>
          <p className="mt-3">
            If you have questions about this privacy policy or want to request deletion of your
            data, open an issue on our GitHub repository.
          </p>
        </section>
      </div>
    </div>
  )
}
