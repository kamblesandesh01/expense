import { ShieldCheck, Sparkles, TrendingUp } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";

interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle: string;
}

export default function AuthLayout({
  children,
  title,
  subtitle,
}: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
        {/* Branding / Hero */}
        <div className="relative hidden lg:block overflow-hidden border-r border-border bg-[radial-gradient(1200px_circle_at_20%_20%,rgba(0,230,118,0.18),transparent_45%),radial-gradient(900px_circle_at_80%_40%,rgba(255,193,7,0.10),transparent_55%)]">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/60" />

          <div className="relative h-full p-12 flex flex-col">
            <div className="flex items-center gap-3">
              <BrandLogo size={44} alt="ExpenseSpy" className="shadow-sm" />
              <div className="flex flex-col leading-tight">
                <span className="text-xl font-bold tracking-tight">ExpenseSpy</span>
                <span className="text-sm text-muted-foreground">
                  Track Smarter. Save Better.
                </span>
              </div>
            </div>

            <div className="mt-16 max-w-lg space-y-6">
              <h2 className="text-4xl font-extrabold tracking-tight">
                Your money, <span className="text-primary">clarified</span>.
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed">
                A premium, privacy-first dashboard to track spending, control budgets,
                and discover insights across your finances—all in one place.
              </p>

              <div className="grid grid-cols-1 gap-3 pt-2">
                {[
                  {
                    icon: <TrendingUp className="h-4 w-4" />,
                    title: "Real-time insights",
                    desc: "Understand what changed and why—fast.",
                  },
                  {
                    icon: <Sparkles className="h-4 w-4" />,
                    title: "Premium experience",
                    desc: "Modern UI, subtle glow, clean fintech aesthetic.",
                  },
                  {
                    icon: <ShieldCheck className="h-4 w-4" />,
                    title: "Secure by design",
                    desc: "Session-based auth, minimal data exposure.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-border bg-card/40 backdrop-blur px-5 py-4 shadow-sm"
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary/15 text-primary ring-1 ring-primary/25">
                        {item.icon}
                      </div>
                      <div>
                        <p className="text-sm font-semibold">{item.title}</p>
                        <p className="text-sm text-muted-foreground mt-0.5">{item.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-auto pt-10 text-xs text-muted-foreground">
              © {new Date().getFullYear()} ExpenseSpy. All rights reserved.
            </div>
          </div>
        </div>

        {/* Auth Form */}
        <div className="relative flex flex-col justify-center px-4 py-10 sm:px-8 lg:px-14">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(800px_circle_at_30%_10%,rgba(0,230,118,0.10),transparent_40%)]" />

          {/* Mobile header */}
          <div className="relative mb-8 flex lg:hidden items-center justify-center gap-3">
            <BrandLogo size={40} alt="ExpenseSpy" />
            <div className="text-left leading-tight">
              <div className="text-lg font-bold">ExpenseSpy</div>
              <div className="text-xs text-muted-foreground">
                Track Smarter. Save Better.
              </div>
            </div>
          </div>

          <div className="relative w-full max-w-md mx-auto">
            <div className="rounded-2xl border border-border bg-card/70 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.45)]">
              <div className="p-6 sm:p-7">
                <div className="space-y-2">
                  <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                    {title}
                  </h1>
                  <p className="text-sm text-muted-foreground">{subtitle}</p>
                </div>

                <div className="mt-6">{children}</div>
              </div>

              <div className="border-t border-border px-6 sm:px-7 py-4 text-xs text-muted-foreground">
                By continuing, you agree to our{" "}
                <a href="#" className="text-primary hover:underline">
                  Terms
                </a>{" "}
                and{" "}
                <a href="#" className="text-primary hover:underline">
                  Privacy Policy
                </a>
                .
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
