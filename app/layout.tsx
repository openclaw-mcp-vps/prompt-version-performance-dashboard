import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PromptMetrics — Compare AI Prompt Versions with Success Metrics',
  description: 'A/B test different prompt versions, track success rates, response quality scores, and cost per successful output. Built for AI product teams.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="baab975e-fa7d-4745-8e71-44f55c3adf39"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
