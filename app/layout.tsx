import type { Metadata } from "next"
import { IBM_Plex_Mono, Nunito_Sans } from "next/font/google"
import { ThemeProvider } from "next-themes"
import { CodeTrail } from "@/components/code-trail"
import { Intro } from "@/components/intro"
import { ProjectMenu } from "@/components/project-menu"
import { Rail } from "@/components/rail"
import { profile } from "@/lib/data"
import "./globals.css"

const sans = Nunito_Sans({ variable: "--font-body", subsets: ["latin"] })
const mono = IBM_Plex_Mono({ variable: "--font-code", subsets: ["latin"], weight: ["400", "500", "600", "700"] })

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.role}`,
  description: profile.intro,
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${sans.variable} ${mono.variable} antialiased`}
    >
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Intro />
          {/* Rail lives here so it stays mounted while routes swap the main content */}
          <div className="relative z-10 lg:grid lg:grid-cols-[290px_1fr]">
            <Rail />
            <main id="top" className="mx-auto w-full max-w-6xl min-w-0 space-y-24 overflow-x-clip px-4 py-6 pb-12 sm:px-8 lg:py-8">
              {children}
              <footer className="flex flex-wrap justify-between gap-2 font-mono text-xs text-muted-foreground">
                <span>
                  © {profile.year} {profile.name}
                </span>
              </footer>
            </main>
          </div>
          <ProjectMenu />
          <CodeTrail />
        </ThemeProvider>
      </body>
    </html>
  )
}
