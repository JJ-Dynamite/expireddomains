import './globals.css'
export const metadata = { title: 'ExpiredDomains - Domain Hunter', description: 'Hunt expired & drooping domains' }
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body className="antialiased">{children}</body></html>)
}
