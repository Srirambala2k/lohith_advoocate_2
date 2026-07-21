import { MessageCircleHeart, ShieldCheck, Clock3, HandCoins } from "lucide-react";
import { Section } from "@/components/layout/section";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { BorderRotate } from "@/components/ui/animated-gradient-border";
import { brandGradient } from "@/lib/gradients";

const values = [
  {
    icon: MessageCircleHeart,
    title: "Personalized Attention",
    description:
      "Every client works directly with the advocate — no hand-offs, no junior staff running your case.",
  },
  {
    icon: ShieldCheck,
    title: "Ethical & Confidential",
    description:
      "Matters are handled with strict confidentiality and in full accordance with Bar Council of India rules.",
  },
  {
    icon: Clock3,
    title: "Timely Updates",
    description:
      "You'll always know where your case stands, with prompt responses to calls, messages, and filings.",
  },
  {
    icon: HandCoins,
    title: "Transparent Fees",
    description:
      "Clear, upfront fee discussions before engagement — no hidden costs or surprise billing.",
  },
];

export function WhyChooseUs() {
  return (
    <Section id="why-choose-us" className="bg-background">
      <ScrollReveal>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-wide text-gold uppercase">
            Why Choose Us
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-navy sm:text-4xl">
            Advocacy built on trust and clarity
          </h2>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.1}>
        <div className="mt-14 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
          <div className="animate-marquee-left flex w-max gap-8">
            {[...values, ...values].map(({ icon: Icon, title, description }, index) => (
              <div key={`${title}-${index}`} className="w-72 shrink-0 text-center">
                <BorderRotate
                  className="inline-block"
                  animationMode="auto-rotate"
                  animationSpeed={4}
                  borderWidth={2}
                  borderRadius={999}
                  gradientColors={brandGradient}
                  backgroundColor="var(--background)"
                >
                  <span className="hover-glow flex size-14 items-center justify-center rounded-full bg-navy-gradient text-gold shadow-gold">
                    <Icon className="size-6" aria-hidden />
                  </span>
                </BorderRotate>
                <h3 className="mt-5 text-base font-semibold text-navy">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </Section>
  );
}
