"use client";

import Image from "next/image";
import { useState } from "react";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "#about" },
  { label: "Training & Courses", href: "#training" },
  { label: "Blog", href: "#insights" },
  { label: "Free Resource Library", href: "#resources" },
  { label: "What We Offer", href: "#faq" },
  { label: "Contact Us", href: "#contact" },
];

const courseItems = ["Technical Analysis", "Fundamental Analysis", "Market Psychology"];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-container header-row">
        <a href="/" className="focus-ring header-brand" aria-label="Smart Growth Ventures home">
          <Image
            src="/sgv-logo-rectangular.png"
            alt="Smart Growth Ventures logo"
            width={300}
            height={100}
            priority
            className="header-logo"
          />
        </a>

        <nav className="header-nav" aria-label="Primary navigation">
          {navItems.map((item) =>
            item.label === "Training & Courses" ? (
              <div className="group relative" key={item.href}>
                <a className="nav-link nav-link-dropdown" href={item.href}>
                  Training & Courses <span className="dropdown-chevron" aria-hidden="true" />
                </a>
                <div className="service-menu">
                  {courseItems.map((service) => (
                    <a
                      className="focus-ring block rounded-md px-4 py-3 text-sm text-white/68 hover:bg-white/[0.05] hover:text-white"
                      href="#faq"
                      key={service}
                    >
                      {service}
                    </a>
                  ))}
                </div>
              </div>
            ) : (
              <a className="nav-link" href={item.href} key={item.href}>
                {item.label}
              </a>
            ),
          )}
        </nav>

        <div className="header-cta">
          <a href="#contact" className="button-primary">
            Book a Consultation <span aria-hidden="true" className="cta-arrow">-&gt;</span>
          </a>
        </div>

        <button
          className="focus-ring header-menu-button size-11 items-center justify-center rounded-md border border-[var(--border)] text-[var(--ink)]"
          type="button"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen(true)}
        >
          <span className="menu-icon" aria-hidden="true" />
        </button>
      </div>

      {open ? (
        <div className="fixed inset-0 z-50 bg-[rgba(255,252,246,0.98)] backdrop-blur-xl lg:hidden">
          <div className="site-container flex min-h-20 items-center justify-between">
            <a href="/" className="focus-ring flex items-center" aria-label="Smart Growth Ventures home">
              <Image
                src="/sgv-logo-rectangular.png"
                alt="Smart Growth Ventures logo"
                width={300}
                height={100}
                className="header-logo"
              />
            </a>
            <button
              className="focus-ring inline-flex size-11 items-center justify-center rounded-md border border-[var(--border)] text-2xl text-[var(--ink)]"
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            >
              x
            </button>
          </div>
          <nav className="site-container grid gap-2 py-6" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <a
                className="focus-ring rounded-md border border-[var(--border)] bg-white px-4 py-4 text-lg font-bold text-[var(--ink)]"
                href={item.href}
                key={item.href}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <div className="mt-3 grid gap-2">
              {courseItems.map((service) => (
                <a
                  className="focus-ring rounded-md px-4 py-3 text-[var(--muted)]"
                  href="#faq"
                  key={service}
                  onClick={() => setOpen(false)}
                >
                  {service}
                </a>
              ))}
            </div>
            <div className="mt-4" onClick={() => setOpen(false)}>
              <a href="#contact" className="button-primary button-large w-full">
                Book a Consultation <span aria-hidden="true" className="cta-arrow">-&gt;</span>
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
