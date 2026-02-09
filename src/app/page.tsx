import Link from "next/link";
import { Button } from "@/components/ui/button";
import { QrCode, BarChart3, Palette, ArrowRight, Link2, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto flex h-14 items-center justify-between px-4">
          <div className="flex items-center gap-2 font-semibold">
            <QrCode className="h-5 w-5" />
            Dynamic QR
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/login">Sign in</Link>
            </Button>
            <Button size="sm" asChild>
              <Link href="/signup">Get started</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="container mx-auto px-4 py-24 text-center">
        <div className="mx-auto max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-muted/50 px-4 py-1.5 text-sm">
            <Zap className="h-3.5 w-3.5" />
            Dynamic QR codes with real-time analytics
          </div>
          <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-6xl">
            QR Codes That You
            <br />
            <span className="text-primary">Control</span>
          </h1>
          <p className="mx-auto mb-10 max-w-xl text-lg text-muted-foreground">
            Create dynamic QR codes that you can update anytime. Track every scan
            with detailed analytics — device type, location, and more.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/signup">
                Create Free QR Code
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/login">Sign in</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-3xl font-bold">
            Everything you need
          </h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <FeatureCard
              icon={<Link2 className="h-6 w-6" />}
              title="Dynamic Links"
              description="Change the destination URL anytime without reprinting or resharing the QR code."
            />
            <FeatureCard
              icon={<BarChart3 className="h-6 w-6" />}
              title="Scan Analytics"
              description="Track scans in real time with charts showing device types, locations, and trends."
            />
            <FeatureCard
              icon={<Palette className="h-6 w-6" />}
              title="Custom Colors"
              description="Match your brand by choosing custom foreground and background colors for your QR code."
            />
            <FeatureCard
              icon={<QrCode className="h-6 w-6" />}
              title="High-Res Downloads"
              description="Download your QR codes in PNG and SVG at print-ready resolution."
            />
            <FeatureCard
              icon={<Zap className="h-6 w-6" />}
              title="Instant Redirects"
              description="Sub-second redirects powered by edge infrastructure. No waiting for your users."
            />
            <FeatureCard
              icon={<ArrowRight className="h-6 w-6" />}
              title="Simple Dashboard"
              description="Create, edit, and manage all your QR codes from one clean, intuitive dashboard."
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold">Ready to get started?</h2>
          <p className="mx-auto mb-8 max-w-md text-muted-foreground">
            Create your first dynamic QR code in under a minute. No credit card required.
          </p>
          <Button size="lg" asChild>
            <Link href="/signup">
              Sign up free
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8 text-center text-sm text-muted-foreground">
        <div className="container mx-auto px-4">
          Built with Next.js, Supabase, and shadcn/ui
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-lg border bg-card p-6">
      <div className="mb-3 inline-flex rounded-lg bg-primary/10 p-2.5 text-primary">
        {icon}
      </div>
      <h3 className="mb-2 font-semibold">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
