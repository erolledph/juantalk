import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

export const metadata = {
  title: 'About | JuanTalk - Random Thoughts & Insights',
  description: 'Learn more about JuanTalk and our perspectives on Asia, Philippines, agriculture, weather, and life.',
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <Header />

      <main className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
        <article className="prose dark:prose-invert max-w-none">
          <h1>About JuanTalk</h1>

          <p>
            JuanTalk is a blog dedicated to sharing random thoughts, observations, and insights
            about Asia, the Philippines, agriculture, weather patterns, lotto musings, and life
            in general. We believe in the power of diverse perspectives and authentic storytelling.
          </p>

          <h2>What We Talk About</h2>

          <p>
            Our blog covers a wide range of topics that matter to us:
          </p>

          <ul>
            <li><strong>Asia & Philippines</strong> - Culture, history, and contemporary insights</li>
            <li><strong>Agriculture</strong> - Farming practices, sustainability, and rural life</li>
            <li><strong>Weather & Climate</strong> - Observations and patterns</li>
            <li><strong>Lotto & Fortune</strong> - Random musings and thoughts</li>
            <li><strong>Life Reflections</strong> - Personal insights and everyday observations</li>
          </ul>

          <h2>Why JuanTalk?</h2>

          <p>
            In a world of curated content, JuanTalk embraces authenticity. We share thoughts
            that don&apos;t always fit neatly into categories—random, honest, and unfiltered perspectives
            from someone passionate about understanding the world around us.
          </p>

          <h2>Stay Connected</h2>

          <p>
            Want to share your thoughts or suggest topics? Head over to our <a href="/contact">contact page</a> and
            let us know what&apos;s on your mind.
          </p>
        </article>
      </main>

      <Footer />
    </div>
  )
}
