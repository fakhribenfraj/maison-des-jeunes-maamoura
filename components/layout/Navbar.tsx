"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";

const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/clubs", label: "Clubs" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="site-container flex h-14 md:h-16 items-center justify-between">
        {/* Logo & Name */}
        <Link href="/" className="flex items-center gap-2 md:gap-3">
          <div className="relative h-9 w-9 md:h-10 md:w-10 overflow-hidden rounded-full">
            <Image
              src="/logo.png"
              alt="Logo Maison des Jeunes Maamoura"
              fill
              className="object-cover"
            />
          </div>
          <div className="hidden lg:block">
            <span
              lang="ar"
              className="block text-sm font-semibold text-brand-navy"
              dir="rtl"
            >
              دار الشباب المعمورة
            </span>
            <span className="block text-xs text-muted-foreground">
              Maison des Jeunes Maamoura
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-[#1E90D4] hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:block">
          <Button
            asChild
            className="rounded-full bg-[#1E90D4] hover:bg-[#1E90D4]/90 text-sm"
          >
            <Link href="/contact">S'inscrire</Link>
          </Button>
        </div>

        {/* Mobile Menu */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <SheetTitle className="sr-only">Menu de navigation</SheetTitle>
            <div className="flex flex-col gap-6 pt-6">
              <Link
                href="/"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2"
              >
                <div className="relative h-8 w-8 overflow-hidden rounded-full">
                  <Image
                    src="/logo.png"
                    alt="Logo"
                    fill
                    className="object-cover"
                  />
                </div>
                <span className="font-semibold text-brand-navy">
                  Maison des Jeunes
                </span>
              </Link>
              <nav className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="text-lg font-medium text-foreground/80 hover:text-[#1E90D4]"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              <Button
                asChild
                className="rounded-full bg-[#1E90D4] hover:bg-[#1E90D4]/90"
                onClick={() => setOpen(false)}
              >
                <Link href="/contact">S'inscrire</Link>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
