"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { GlassLayer } from "@/components/liquid-glass/glass-layer";
import { navItems } from "./_data/site";

export function GlassNavigation() {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const selected = preview ?? pathname;

  useLayoutEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const position = () => {
      const link = Array.from(nav.querySelectorAll<HTMLAnchorElement>("a")).find(item => item.getAttribute("href") === selected);
      nav.style.setProperty("--nav-visible", link && nav.offsetWidth ? "1" : "0");
      if (!link) return;
      nav.style.setProperty("--nav-left", `${link.offsetLeft}px`);
      nav.style.setProperty("--nav-top", `${link.offsetTop}px`);
      nav.style.setProperty("--nav-width", `${link.offsetWidth}px`);
      nav.style.setProperty("--nav-height", `${link.offsetHeight}px`);
    };
    position();
    const observer = new ResizeObserver(position);
    observer.observe(nav);
    nav.querySelectorAll("a").forEach(link => observer.observe(link));
    return () => observer.disconnect();
  }, [selected]);

  return (
    <nav ref={navRef} className="site-nav glass-navigation" aria-label="Main navigation"
      onMouseLeave={() => {
        const focused = navRef.current?.querySelector<HTMLAnchorElement>("a:focus");
        setPreview(focused?.getAttribute("href") ?? null);
      }}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setPreview(null); }}>
      <span className="glass-navigation__selection" data-glass-host="" aria-hidden="true"><GlassLayer material="tinted" pull={false} /></span>
      {navItems.map(item => (
        <a key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined}
          onMouseEnter={() => setPreview(item.href)} onFocus={() => setPreview(item.href)}>
          {item.label}
        </a>
      ))}
    </nav>
  );
}
