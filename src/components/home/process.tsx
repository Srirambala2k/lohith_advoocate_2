import Image from "next/image";
import { Section } from "@/components/layout/section";
import { ScrollReveal } from "@/components/shared/scroll-reveal";

const steps = [
  {
    step: "01",
    title: "Initial Consultation",
    description: "Share the details of your matter over a call, message, or in-person meeting.",
  },
  {
    step: "02",
    title: "Case Assessment",
    description: "Your case is reviewed in depth to outline the realistic options and legal strategy.",
  },
  {
    step: "03",
    title: "Representation & Filing",
    description: "Petitions, filings, and representation are handled before the appropriate court or forum.",
  },
  {
    step: "04",
    title: "Resolution & Follow-up",
    description: "You're kept informed through to resolution, with continued support as needed.",
  },
];

export function Process() {
  return (
    <Section id="process" className="relative overflow-hidden">
      <Image
        src="/lo7.jpg"
        alt="Law books and a gavel"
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
              How It Works
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
              A clear process from consultation to resolution
            </h2>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="relative mt-14 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
            <div className="animate-marquee-right flex w-max gap-10">
              {[...steps, ...steps].map(({ step, title, description }, index) => (
                <div
                  key={`${step}-${index}`}
                  className="hover-glow w-72 shrink-0 rounded-xl border border-white/40 bg-white/70 p-6 backdrop-blur-xl"
                >
                  <span className="font-heading text-4xl font-semibold text-gold/40">
                    {step}
                  </span>
                  <h3 className="mt-3 text-base font-semibold text-navy">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </Section>
  );
}
