"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Instagram from "@/components/site/InstagramIcon";
import Brand from "@/components/brand/Brand";
import { siteConfig } from "@/config/site";
import { navigation } from "@/config/portfolio";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const drawer = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const dialog = drawer.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnDesktop = () => {
      if (window.innerWidth >= 1080) setOpen(false);
    };
    window.addEventListener("resize", closeOnDesktop);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("resize", closeOnDesktop);
    };
  }, [open]);
  function closeMenu() {
    setOpen(false);
    trigger.current?.focus();
  }

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="site-header">
        <div className="header-inner">
          <Link href="/" aria-label="SS Exterior home" className="brand-link">
            <Brand />
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <a
              className="header-instagram icon-button"
              href={siteConfig.contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="SS Exterior on Instagram"
            >
              <Instagram width={19} height={19} />
            </a>
          <a href="/#enquiry" className="button button-gold header-cta">
              Let’s talk <ArrowUpRight size={17} />
            </a>
            <button
              ref={trigger}
              className="menu-toggle icon-button"
              onClick={() => setOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={open}
              aria-controls="mobile-navigation"
            >
              <Menu size={25} />
            </button>
          </div>
        </div>
      </header>
      <dialog
        ref={drawer}
        id="mobile-navigation"
        className="navigation-dialog"
        aria-label="Navigation"
        onCancel={(event) => {
          event.preventDefault();
          closeMenu();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMenu();
        }}
      >
        <div className="navigation-panel">
          <div className="navigation-top">
            <Brand compact />
            <button
              className="icon-button"
              aria-label="Close navigation menu"
              onClick={closeMenu}
            >
              <X size={25} />
            </button>
          </div>
          <span className="eyebrow">Explore SS Exterior</span>
          <nav aria-label="Mobile navigation">
            {navigation.map((item, index) => (
              <a href={item.href} key={item.href} onClick={closeMenu}>
                <span className="nav-index">0{index + 1}</span>
                {item.label}
                <ArrowUpRight size={23} />
              </a>
            ))}
          </nav>
          <div className="navigation-bottom">
            <p>Let’s build something distinctive.</p>
            <a href="tel:+917905080922">
              +91 79050 80922 <ArrowUpRight size={16} />
            </a>
            <a
              href={siteConfig.contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram width={17} height={17} /> @ssexteri_or
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
