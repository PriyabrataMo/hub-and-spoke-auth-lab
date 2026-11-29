import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import Script from "next/script"
import { TooltipProvider } from "@/components/ui/tooltip"
import "./globals.css"

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] })
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Auth Hub Playground",
  description: "Interactive simulator for hub-and-spoke identity federation: step through a login, read the tokens, then break things on purpose.",
}

const themeScript = `try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}`

// Showbug "Report a problem" widget. Both values come from the project page in the
// Showbug dashboard. NEXT_PUBLIC_ values are inlined at build time, so set them before
// building (see README, "Showbug widget"). No key, no widget.
const showbugKey = process.env.NEXT_PUBLIC_SHOWBUG_KEY
const showbugApi = process.env.NEXT_PUBLIC_SHOWBUG_API

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <TooltipProvider>{children}</TooltipProvider>
        {showbugKey ? (
          <Script
            src="https://app.showbugai.com/sdk/loader.js"
            data-key={showbugKey}
            data-api={showbugApi}
            strategy="afterInteractive"
          />
        ) : null}
      </body>
    </html>
  )
}
