import { createPageMetadata } from '@/lib/seo'

export const metadata = createPageMetadata({
  title: 'Agentic AI Demo',
  description:
    'Interaktive Schulungsdemo zur Funktionsweise von Agentic AI und toolgestützten Arbeitsabläufen.',
  path: '/agent-demo',
  index: false,
})

export default function AgentDemoLayout({ children }) {
  return children
}
