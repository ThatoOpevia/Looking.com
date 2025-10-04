import './globals.css'
import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'
import { ReactNode } from 'react'

export const metadata = {
  title: 'LOOQING — Find & book trusted services',
  description: 'From barbers and mechanics to tutors and cleaners. Compare profiles, chat, and pay securely.'
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <NavBar/>
        <main>{children}</main>
        <Footer/>
      </body>
    </html>
  )
}
