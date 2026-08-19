import Image from "next/image";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { Section } from "@/components/layout/section";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { BorderRotate } from "@/components/ui/animated-gradient-border";
import { practiceAreas } from "@/lib/constants/practice-areas";
import { brandGradient } from "@/lib/gradients";

export function PracticeAreas() {
  return (
    <Section id="practice-areas" className="relative overflow-hidden">
      <Image
        src="/lo6.jpg"
        alt="Scales of justice in a courtroom"
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div aria-hidden className="absolute inset-0 bg-navy-gradient opacity-70" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative z-10">
      <ScrollReveal>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-wide text-gold uppercase">
            Practice Areas
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
            Focused representation across key legal matters
          </h2>
        </div>
      </ScrollReveal>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {practiceAreas.map(({ slug, title, icon: Icon, summary, details }, index) => (
          <ScrollReveal key={slug} delay={index * 0.06}>
            <BorderRotate
              className="h-full"
              animationMode="rotate-on-hover"
              animationSpeed={4}
              borderWidth={2}
              borderRadius={14}
              gradientColors={brandGradient}
              backgroundColor="var(--card)"
            >
              <Card className="hover-glow h-full border border-white/40 bg-white/70 shadow-none ring-0 backdrop-blur-xl">
                <CardHeader className="gap-3">
                  <span className="flex size-11 items-center justify-center rounded-lg bg-navy text-gold">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <CardTitle className="text-lg">{title}</CardTitle>
                  <CardDescription>{summary}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2 text-sm text-charcoal/80">
                        <Check className="mt-0.5 size-3.5 shrink-0 text-gold" aria-hidden />
                        {detail}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/practice-areas/${slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-navy transition-colors hover:text-gold"
                  >
                    Learn more
                    <ArrowRight className="size-3.5" aria-hidden />
                  </Link>
                </CardContent>
              </Card>
            </BorderRotate>
          </ScrollReveal>
        ))}
      </div>
      </div>
    </Section>
  );
}
