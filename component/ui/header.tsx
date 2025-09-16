"use client";

import React from "react";
import Link from "next/link";
import { useState } from "react";
import { AudioWaveform, X, Menu, MessageCircle, Phone } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { SignInButton } from "../auth/sign-in-button";
import { Button } from "./button";

export function Header() {
  const navItems = [
    { href: "/features", label: "Features" },
    { href: "/about", label: "About Aura" },
  ];

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isAuthenticated = false;

  return (
    <div className="w-full fixed top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="absolute inset-0 border-b border-primary/10" />
      <header className="relative max-w-6xl mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center space-x-2 transition-opacity hover:opacity-80"
          >
            <AudioWaveform className="h-7 w-7 text-[#6EAB74]" />
            <div className="flex flex-col">
              <span className="font-semibold text-lg text-[#6EAB74]">
                Aura3.0
              </span>
            </div>
          </Link>

          {/* Navigation + Actions */}
          <div className="flex items-center gap-4">
            <nav className="hidden md:flex items-center space-x-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-primary/5 rounded-md transition-colors"
                >
                  {item.label}
                </Link>
              ))}

              {/* Emergency Contact Button */}
              <Button
                asChild
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md"
              >
                <a
                  href="https://www.aasra.info/helpline.html"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Emergency Contact
                </a>
              </Button>
            </nav>
            <div className="flex items-center gap-3">
                <ThemeToggle />
                <SignInButton />

                {/* Mobile menu toggle */}
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden"
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                  {isMenuOpen ? (
                    <X className="h-5 w-5" />
                  ) : (
                    <Menu className="h-5 w-5" />
                  )}
                </Button>
              </div>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-primary/10">
          <nav className="flex flex-col space-y-1 py-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-primary/5 rounded-md transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}

            {/* Emergency Contact in Mobile Menu */}
            <Button
              asChild
              className="mt-2 mx-4 gap-2 bg-red-600 hover:bg-red-700 text-white"
            >
              <Link href="https://www.aasra.info/helpline.html" onClick={() => setIsMenuOpen(false)}>
                <Phone className="w-4 h-4" />
                Emergency Contact
              </Link>
            </Button>

            {isAuthenticated && (
              <Button
                asChild
                className="mt-2 mx-4 gap-2 bg-primary/90 hover:bg-primary"
              >
                <Link href="/dashboard">
                  <MessageCircle className="w-4 h-4" />
                  <span>Start Chat</span>
                </Link>
              </Button>
            )}
          </nav>
        </div>
      )}
    </div>
  );
}
