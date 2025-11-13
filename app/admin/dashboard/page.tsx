import { isAdminAuthenticated } from '@/lib/auth'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { FileText, MessageSquare, Mail, Settings, Plus } from 'lucide-react'

export const metadata = {
  title: 'Admin Dashboard | Jumble Blog',
}

export default async function AdminDashboard() {
  const authenticated = await isAdminAuthenticated()

  if (!authenticated) {
    redirect('/admin/login')
  }

  const stats = [
    {
      label: 'Blog Posts',
      value: '0',
      icon: FileText,
      href: '#content',
      color: 'bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-400',
    },
    {
      label: 'Comments',
      value: '0',
      icon: MessageSquare,
      href: '#comments',
      color: 'bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400',
    },
    {
      label: 'Subscribers',
      value: '0',
      icon: Mail,
      href: '#subscribers',
      color: 'bg-purple-100 text-purple-600 dark:bg-purple-900 dark:text-purple-400',
    },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Admin Dashboard
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Welcome back! Manage your blog content, comments, and subscribers here.
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-6 md:grid-cols-3">
        {stats.map(stat => {
          const Icon = stat.icon
          return (
            <div
              key={stat.label}
              className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {stat.label}
                  </p>
                  <p className="mt-1 text-3xl font-bold text-gray-900 dark:text-white">
                    {stat.value}
                  </p>
                </div>
                <div className={`rounded-lg p-3 ${stat.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
          <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
            Quick Actions
          </h2>
          <div className="space-y-3">
            <Link
              href="/admin/create"
              className="flex items-center gap-3 rounded-lg bg-blue-600 px-4 py-3 text-white transition-colors hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-800"
            >
              <Plus className="h-5 w-5" />
              Create New Post
            </Link>
            <Link
              href="/admin/dashboard"
              className="flex items-center gap-3 rounded-lg border border-gray-300 px-4 py-3 text-gray-900 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:text-white dark:hover:bg-gray-800"
            >
              <FileText className="h-5 w-5" />
              Manage Posts
            </Link>
            <Link
              href="/admin/dashboard"
              className="flex items-center gap-3 rounded-lg border border-gray-300 px-4 py-3 text-gray-900 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:text-white dark:hover:bg-gray-800"
            >
              <MessageSquare className="h-5 w-5" />
              Review Comments
            </Link>
          </div>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
          <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
            Resources
          </h2>
          <div className="space-y-3">
            <a
              href="https://www.bing.com/webmaster"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-lg border border-gray-300 px-4 py-3 text-gray-900 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:text-white dark:hover:bg-gray-800"
            >
              🔍 Bing Webmaster Tools
            </a>
            <a
              href="https://search.google.com/search-console"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-lg border border-gray-300 px-4 py-3 text-gray-900 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:text-white dark:hover:bg-gray-800"
            >
              🔍 Google Search Console
            </a>
            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-lg border border-gray-300 px-4 py-3 text-gray-900 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:text-white dark:hover:bg-gray-800"
            >
              📄 Sitemap XML
            </a>
          </div>
        </div>
      </div>

      {/* Onboarding */}
      <div className="rounded-lg border-l-4 border-blue-600 bg-blue-50 p-6 dark:border-blue-400 dark:bg-blue-950">
        <h2 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">
          ⚙️ Setup Instructions
        </h2>
        <ol className="space-y-2 text-sm text-blue-800 dark:text-blue-200 list-decimal list-inside">
          <li>Configure your <code className="bg-white dark:bg-gray-800 px-2 py-1 rounded text-xs">.env.local</code> file with GitHub and Firebase credentials</li>
          <li>Create your first blog post using the &quot;Create New Post&quot; button</li>
          <li>Submit your blog URLs to Bing and Google search engines</li>
          <li>Monitor comments and subscriber growth</li>
          <li>Keep your posts updated and engage with your community</li>
        </ol>
      </div>
    </div>
  )
}
