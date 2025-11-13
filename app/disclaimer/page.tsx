import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

export const metadata = {
  title: 'Disclaimer | Jumble Blog',
  description: 'Our disclaimer and liability notice.',
}

export default function DisclaimerPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <Header />

      <main className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
        <article className="prose dark:prose-invert max-w-none">
          <h1>Disclaimer</h1>

          <p>
            Last updated: November 2025
          </p>

          <h2>General Disclaimer</h2>

          <p>
            The information provided by Jumble Blog on this website is for general informational purposes only. All information on the site is provided in good faith, however we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability or completeness of any information on the site.
          </p>

          <h2>External Links Disclaimer</h2>

          <p>
            The Site may contain links to external websites that are not provided or maintained by us. Please note that we do not have control of the content of these sites, and we accept no responsibility or liability for their content or for any damage caused by using them.
          </p>

          <h2>Views and Opinions</h2>

          <p>
            Any views or opinions expressed in the articles on Jumble Blog are the personal views and opinions of the respective authors and do not reflect the official views of Jumble Blog. The information provided is for educational purposes only.
          </p>

          <h2>No Professional Advice</h2>

          <p>
            The content on this site should not be construed as professional advice. If you need professional advice, please consult with a qualified professional in the relevant field.
          </p>

          <h2>Limitation of Liability</h2>

          <p>
            Under no circumstances shall Jumble Blog, its owners, employees, or agents be liable to you or any third parties for any direct, indirect, incidental, special, or consequential damages arising out of your access to, or use of, this website.
          </p>

          <h2>Contact Us</h2>

          <p>
            If you have questions about this Disclaimer, please contact us at contact@jumbleblog.com
          </p>
        </article>
      </main>

      <Footer />
    </div>
  )
}
