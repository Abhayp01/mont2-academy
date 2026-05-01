import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Badge } from "@/components/ui/badge";

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col overflow-hidden relative">
      <Navbar />

      <main className="flex-1 pt-20 relative z-10">
        <section className="relative min-h-[60vh] flex items-center justify-center pt-20 pb-32 overflow-hidden bg-background">
          {/* Animated Backgrounds */}
          <div className="absolute inset-0 bg-grid opacity-50 dark:opacity-20 z-0 mask-image-gradient" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-mont-violet/20 dark:bg-mont-violet/40 rounded-full blur-[140px] pointer-events-none z-0" />

          <div className="container relative z-10 mx-auto px-6 text-center flex flex-col items-center">
            <div className="max-w-3xl mx-auto flex flex-col items-center gap-6">
              <Badge variant="outline" className="text-mont-violet border-mont-violet/30">Our Mission</Badge>
              <h1 className="text-5xl md:text-7xl tracking-tight leading-tight text-foreground drop-shadow-2xl font-heading font-bold">
                Democratizing <br />
                <span className="text-gradient font-semibold">
                  AI Education.
                </span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed mt-4">
                MONT2 Academy was founded on the belief that cutting-edge AI and Data Science education shouldn't be locked behind expensive degrees. We bring industry-standard curriculum directly to you, focusing on real-world implementation, not just theory.
              </p>
            </div>
          </div>
        </section>

        <section className="py-24 bg-card/30 border-y border-border">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-5xl font-bold font-heading mb-8 text-foreground">Why We Started</h2>
              <div className="text-left space-y-6 text-lg text-muted-foreground bg-white/5 dark:bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-md">
                <p>
                  As practicing ML engineers, we noticed a massive gap between what traditional courses taught and what companies actually needed. Fresh graduates knew the math behind backpropagation but struggled to deploy a simple model to production.
                </p>
                <p>
                  We built MONT2 Academy to bridge this gap. Our curriculum is obsessively designed around modern tooling, best practices, and the actual day-to-day work of data professionals.
                </p>
                <p className="font-semibold text-foreground">
                  Whether you're starting from scratch or looking to upskill, we're here to help you build real AI, and build a real career.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
