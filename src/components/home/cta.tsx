import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/constants/site-config";
import { cn } from "@/lib/utils";

export function Cta() {
  return (
    <section className="bg-navy-gradient py-20 text-white md:py-24">
      <div className="mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
        <h2 className="text-3xl font-semibold sm:text-4xl">
          Ready to discuss your case?
        </h2>
        <p className="mt-4 max-w-xl text-white/75">
          Reach out for a confidential consultation with {siteConfig.fullName}.
          Every matter is treated with the discretion it deserves.
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/book-consultation"
            className={cn(buttonVariants({ variant: "gold", size: "lg" }), "h-12 px-8 text-base")}
          >
            Book a Consultation
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-12 items-center justify-center rounded-lg border border-white/25 px-8 text-base font-medium text-white transition-colors hover:bg-white/10"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
