import './globals.css'

export const metadata = {
  title: 'Nazim Uddin — Full-Stack Developer',
  description: 'Full-Stack Developer specializing in Java, Laravel, REST API, React, Next.js, Android & Web Development.',
  keywords: ['Full-Stack Developer', 'Java', 'Laravel', 'React', 'Next.js', 'Android', 'REST API'],
  authors: [{ name: 'Nazim Uddin' }],
  openGraph: {
    title: 'Nazim Uddin — Full-Stack Developer',
    description: 'Premium full-stack development services. Java · Laravel · React · Next.js · Android',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&family=Space+Mono:wght@400;700&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="font-['Poppins',sans-serif]">
        {children}
      </body>
    </html>
  )
}
