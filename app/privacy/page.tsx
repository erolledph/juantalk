import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

export const metadata = {
  title: 'Privacy Policy | Jumble Blog',
  description: 'Our privacy policy and data protection practices.',
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <Header />

      <main className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
        <article className="prose dark:prose-invert max-w-none">
          <h1>Privacy Policy</h1>

          <p>
            Last updated: November 2025
          </p>

          <h2>Introduction</h2>

          <p>
            Jumble Blog (&quot;we&quot; or &quot;us&quot; or &quot;our&quot;) operates the Jumble Blog website (the &quot;Service&quot;).
          </p>

          <p>
            This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our Service and the choices you have associated with that data.
          </p>

          <h2>Information Collection and Use</h2>

          <p>
            We collect several different types of information for various purposes to provide and improve our Service to you.
          </p>

          <h3>Types of Data Collected:</h3>

          <ul>
            <li><strong>Email Address</strong> - When you subscribe to our newsletter</li>
            <li><strong>Name</strong> - When you leave a comment or contact us</li>
            <li><strong>Usage Data</strong> - Information about how the Service is accessed and used</li>
          </ul>

          <h2>Use of Data</h2>

          <p>
            Jumble Blog uses the collected data for various purposes:
          </p>

          <ul>
            <li>To provide and maintain our Service</li>
            <li>To notify you about changes to our Service</li>
            <li>To allow you to participate in interactive features of our Service</li>
            <li>To provide customer support</li>
            <li>To gather analysis or valuable information so that we can improve our Service</li>
            <li>To send newsletter emails (if you&apos;ve opted in)</li>
          </ul>

          <h2>Security of Data</h2>

          <p>
            The security of your data is important to us but remember that no method of transmission over the Internet or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your Personal Data, we cannot guarantee its absolute security.
          </p>

          <h2>Contact Us</h2>

          <p>
            If you have any questions about this Privacy Policy, please contact us at contact@jumbleblog.com
          </p>
        </article>
      </main>

      <Footer />
    </div>
  )
}
