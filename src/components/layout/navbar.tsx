"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";
import { useScrollNavbar } from "@/hooks/use-scroll-navbar";
import { useActiveSection } from "@/hooks/use-active-section";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { siteConfig } from "@/lib/constants/site-config";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Practice Areas", href: "/#practice-areas" },
  { label: "Why Choose Us", href: "/#why-choose-us" },
  { label: "Process", href: "/#process" },
  { label: "Testimonials", href: "/#testimonials" },
  { label: "Contact", href: "/contact" },
];

const sectionIds = navLinks
  .filter((link) => link.href.startsWith("/#"))
  .map((link) => link.href.slice(2));

function isLinkActive(href: string, pathname: string, activeSection: string | null) {
  if (href.startsWith("/#")) {
    return pathname === "/" && activeSection === href.slice(2);
  }
  return pathname === href;
}

export function Navbar() {
  const scrolledPast = useScrollNavbar();
  const pathname = usePathname();
  const activeSection = useActiveSection(sectionIds);

  // Only the homepage opens on a full-bleed dark hero — everywhere else
  // the page content starts light, so the navbar should never go transparent.
  const overDarkHero = pathname === "/";
  const scrolled = scrolledPast || !overDarkHero;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-colors duration-300",
        scrolled ? "glass-nav" : "bg-transparent"
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className={cn(
            "flex items-center gap-2 font-heading text-lg font-semibold transition-colors",
            scrolled ? "text-navy dark:text-white" : "text-white"
          )}
        >
          <Image src="/lo8.jpg" alt="" width={24} height={24} className="rounded-full" />
          {siteConfig.name}
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const isActive = isLinkActive(link.href, pathname, activeSection);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors",
                  isActive
                    ? "font-semibold text-gold"
                    : scrolled
                      ? "text-charcoal/80 hover:text-navy dark:text-white/80 dark:hover:text-white"
                      : "text-white/85 hover:text-white"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <ThemeToggle
            iconClassName={cn(
              scrolled ? "text-charcoal/70 dark:text-white/70" : "text-white/85"
            )}
          />
          <Link
            href="/book-consultation"
            className={buttonVariants({ variant: "gold" })}
          >
            Book Consultation
          </Link>
        </div>

        <Sheet>
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                className={cn("md:hidden", !scrolled && "text-white hover:bg-white/10 hover:text-white")}
                aria-label="Open menu"
              />
            }
          >
            <Menu className="size-5" />
          </SheetTrigger>
          <SheetContent side="right">
            <SheetHeader>
              <SheetTitle>{siteConfig.name}</SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col gap-1 px-4">
              {navLinks.map((link) => {
                const isActive = isLinkActive(link.href, pathname, activeSection);
                return (
                  <SheetClose
                    key={link.href}
                    nativeButton={false}
                    render={
                      <Link
                        href={link.href}
                        className={cn(
                          "rounded-md px-2 py-2.5 text-sm font-medium hover:bg-accent",
                          isActive ? "font-semibold text-gold" : "text-foreground"
                        )}
                      />
                    }
                  >
                    {link.label}
                  </SheetClose>
                );
              })}
              <div className="flex items-center justify-between rounded-md px-2 py-2.5">
                <span className="text-sm font-medium text-foreground">Theme</span>
                <ThemeToggle iconClassName="text-foreground/70" />
              </div>
              <SheetClose
                nativeButton={false}
                render={
                  <Link
                    href="/book-consultation"
                    className={cn(buttonVariants({ variant: "gold" }), "mt-2 w-full")}
                  />
                }
              >
                Book Consultation
              </SheetClose>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
