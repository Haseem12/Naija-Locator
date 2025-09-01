import { AddressSearch } from "@/components/address-search"
import { Card } from "@/components/ui/card"
import { BulkAddressUpload } from "@/components/bulk-address-upload"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-muted to-accent/5">
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">NL</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Naija Locator AI</h1>
                <p className="text-xs text-muted-foreground">Powered by Sagheer+ Lab</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 lg:py-12">
        <div className="text-center mb-8 lg:mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Find Any Nigerian Address
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            AI-powered address lookup with visual previews of housing and roads across Nigeria
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <Card className="p-4 md:p-6 lg:p-8 shadow-xl border-border/50 backdrop-blur-sm bg-card/80 animate-slide-up">
            <Tabs defaultValue="single" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="single" className="text-xs md:text-sm">
                  Single Address
                </TabsTrigger>
                <TabsTrigger value="bulk" className="text-xs md:text-sm">
                  Bulk Upload
                </TabsTrigger>
              </TabsList>

              <TabsContent value="single">
                <AddressSearch />
              </TabsContent>

              <TabsContent value="bulk">
                <BulkAddressUpload />
              </TabsContent>
            </Tabs>
          </Card>
        </div>
      </div>

      <footer className="border-t border-border bg-card/30 backdrop-blur-sm mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="text-center md:text-left">
              <h3 className="font-semibold text-foreground mb-2 text-sm md:text-base">Contact Us</h3>
              <div className="space-y-1 text-xs md:text-sm text-muted-foreground">
                <p>Innovation Hub Abuja</p>
                <p>Wuse 2, Nigeria</p>
                <p>Phone: 08063386516</p>
                <p>Email: hello@sagheerplus.com.ng</p>
              </div>
            </div>

            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-xs">NL</span>
                </div>
                <span className="font-bold text-foreground text-sm md:text-base">Naija Locator AI</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Powered by <span className="text-primary font-semibold">Sagheer+ Lab</span>
              </p>
            </div>

            <div className="text-center md:text-right">
              <h3 className="font-semibold text-foreground mb-2 text-sm md:text-base">Quick Links</h3>
              <div className="space-y-1">
                <div>
                  <a
                    href="/terms"
                    className="text-xs md:text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    Terms of Service
                  </a>
                </div>
                <div>
                  <a
                    href="/privacy"
                    className="text-xs md:text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    Privacy Policy
                  </a>
                </div>
                <div>
                  <a
                    href="#contact"
                    className="text-xs md:text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    Support
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-4">
            <div className="text-center">
              <p className="text-muted-foreground text-xs md:text-sm">
                © 2024 Naija Locator AI. All rights reserved. Powered by{" "}
                <span className="text-primary font-semibold">Sagheer+ Lab</span>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
