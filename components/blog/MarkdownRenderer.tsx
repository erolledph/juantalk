'use client'

import { marked } from 'marked'
import { useEffect, useState } from 'react'

interface MarkdownRendererProps {
  content: string
}

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  const [html, setHtml] = useState('')

  useEffect(() => {
    const renderMarkdown = async () => {
      const result = await marked(content, {
        breaks: true,
        gfm: true,
      })
      setHtml(result)
    }

    renderMarkdown()
  }, [content])

  return (
    <div
      className="prose dark:prose-invert max-w-none"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
