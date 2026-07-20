import { Check } from "lucide-react";
import { Section } from "@/components/layout/section";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { BorderRotate } from "@/components/ui/animated-gradient-border";
import { practiceAreas } from "@/lib/constants/practice-areas";
import { brandGradient } from "@/lib/gradients";

export function PracticeAreas() {
  return (
    <Section id="practice-areas" className="bg-accent/40">
      <ScrollReveal>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-wide text-gold uppercase">
            Practice Areas
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-navy sm:text-4xl">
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
              <Card className="h-full ring-0 shadow-none transition-shadow hover:shadow-gold">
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
                </CardContent>
              </Card>
            </BorderRotate>
          </ScrollReveal>
        ))}
      </div>
    </Section>
  );
}
