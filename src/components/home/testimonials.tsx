import { Quote } from "lucide-react";
import { Section } from "@/components/layout/section";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { testimonials } from "@/lib/constants/testimonials";

function initials(name: string) {
  return name
    .split(",")[0]
    .trim()
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function Testimonials() {
  return (
    <Section id="testimonials" className="bg-background">
      <ScrollReveal>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-wide text-gold uppercase">
            Testimonials
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-navy sm:text-4xl">
            What clients say
          </h2>
        </div>
      </ScrollReveal>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {testimonials.map(({ name, caseType, quote }, index) => (
          <ScrollReveal key={name} delay={index * 0.08}>
            <Card className="hover-glow h-full ring-1 ring-navy/10">
              <CardContent className="flex h-full flex-col">
                <Quote className="size-6 text-gold" aria-hidden />
                <p className="mt-4 flex-1 text-sm leading-relaxed text-charcoal/80">
                  &ldquo;{quote}&rdquo;
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback className="bg-navy text-xs font-medium text-gold">
                      {initials(name)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium text-navy">{name}</p>
                    <p className="text-xs text-charcoal/60">{caseType}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </ScrollReveal>
        ))}
      </div>
    </Section>
  );
}
