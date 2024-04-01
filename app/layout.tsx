import Footer from "components/Footer/Footer"
import Header from "components/Header/Header"
import "styles/tailwind.css"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="max-w-screen min-h-screen">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}
