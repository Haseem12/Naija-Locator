import { Card } from "@/components/ui/card"
import Link from "next/link"

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-muted to-accent/5">
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">NL</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Naija Locator AI</h1>
                <p className="text-xs text-muted-foreground">Powered by Sagheer+ Lab</p>
              </div>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 lg:py-12">
        <div className="max-w-4xl mx-auto">
          <Card className="p-6 md:p-8 lg:p-10 shadow-xl border-border/50 backdrop-blur-sm bg-card/80">
            <div className="mb-8">
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-4">Terms of Service</h1>
              <p className="text-sm md:text-base text-muted-foreground">Last updated: December 2024</p>
            </div>

            <div className="prose prose-sm md:prose-base max-w-none space-y-6 text-foreground">
              <section>
                <h2 className="text-lg md:text-xl font-semibold mb-3">1. Acceptance of Terms</h2>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  By accessing and using Naija Locator AI, you accept and agree to be bound by the terms and provision
                  of this agreement. If you do not agree to abide by the above, please do not use this service.
                </p>
              </section>

              <section>
                <h2 className="text-lg md:text-xl font-semibold mb-3">2. Service Description</h2>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  Naija Locator AI is an AI-powered address lookup service that helps users find and locate addresses
                  across Nigeria. The service provides address information, coordinates, and visual previews to assist
                  with location identification.
                </p>
              </section>

              <section>
                <h2 className="text-lg md:text-xl font-semibold mb-3">3. Use License</h2>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-3">
                  Permission is granted to temporarily use Naija Locator AI for personal, non-commercial transitory
                  viewing only. This is the grant of a license, not a transfer of title, and under this license you may
                  not:
                </p>
                <ul className="list-disc list-inside space-y-1 text-sm md:text-base text-muted-foreground ml-4">
                  <li>modify or copy the materials</li>
                  <li>use the materials for any commercial purpose or for any public display</li>
                  <li>attempt to reverse engineer any software contained on the website</li>
                  <li>remove any copyright or other proprietary notations from the materials</li>
                </ul>
              </section>

              <section>
                <h2 className="text-lg md:text-xl font-semibold mb-3">4. Data Accuracy</h2>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  While we strive to provide accurate address information, Naija Locator AI does not guarantee the
                  accuracy, completeness, or reliability of any address data provided. Users should verify important
                  address information through official sources.
                </p>
              </section>

              <section>
                <h2 className="text-lg md:text-xl font-semibold mb-3">5. Privacy Policy</h2>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  Your privacy is important to us. We collect minimal data necessary to provide our services and do not
                  share personal information with third parties without your consent, except as required by law.
                </p>
              </section>

              <section>
                <h2 className="text-lg md:text-xl font-semibold mb-3">6. Limitations</h2>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  In no event shall Sagheer+ Lab or its suppliers be liable for any damages (including, without
                  limitation, damages for loss of data or profit, or due to business interruption) arising out of the
                  use or inability to use Naija Locator AI.
                </p>
              </section>

              <section>
                <h2 className="text-lg md:text-xl font-semibold mb-3">7. Contact Information</h2>
                <div className="bg-muted/30 p-4 rounded-lg">
                  <p className="text-sm md:text-base text-muted-foreground mb-2">
                    <strong className="text-foreground">Sagheer+ Lab</strong>
                  </p>
                  <p className="text-sm text-muted-foreground">Innovation Hub Abuja, Wuse 2, Nigeria</p>
                  <p className="text-sm text-muted-foreground">Phone: 08063386516</p>
                  <p className="text-sm text-muted-foreground">Email: hello@sagheerplus.com.ng</p>
                </div>
              </section>

              <section>
                <h2 className="text-lg md:text-xl font-semibold mb-3">8. Changes to Terms</h2>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  Sagheer+ Lab reserves the right to revise these terms of service at any time without notice. By using
                  this service, you are agreeing to be bound by the then current version of these terms of service.
                </p>
              </section>
            </div>

            <div className="mt-8 pt-6 border-t border-border">
              <Link
                href="/"
                className="inline-flex items-center text-sm md:text-base text-primary hover:text-primary/80 transition-colors"
              >
                ← Back to Naija Locator AI
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </main>
  )
}
