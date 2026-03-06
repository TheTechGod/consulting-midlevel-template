import './globals.css'

export const metadata = {
  title: 'Alexis Stratton, PhD',
  description: 'Stabilizing Organizations, Empowering Leadership',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
