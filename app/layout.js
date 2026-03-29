export const metadata = {
  title: 'Datenschutz & Impressum | Anna Hryshchenko',
  description: 'Datenschutzerklärung und Impressum - Anna Hryshchenko, Ärztin in München',
}

export default function RootLayout({ children }) {
  return (
    <html lang="de">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}
