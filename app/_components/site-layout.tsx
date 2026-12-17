import { GlassNavigation } from "../glass-navigation";
import { GlassButton } from "@/components/liquid-glass";
import { navItems } from "../_data/site";
import { NavigationBehavior } from "../navigation-behavior";

export function Header() {
  return (
    <header className="site-header">
      <NavigationBehavior />
      <div className="shell site-header__inner">
        <a className="brand" href="/" aria-label="Green Village Anuradhapura home">
          <span className="brand__mark"><img src="/green-village-logo.png" alt="" /></span>
          <span><strong>Green Village</strong><small>Anuradhapura</small></span>
        </a>
        <GlassNavigation />
        <details className="mobile-nav">
          <summary aria-label="Open navigation"><span>Menu</span><span aria-hidden="true">☰</span></summary>
          <nav aria-label="Mobile navigation">
            {navItems.map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}
            <a className="mobile-nav__plan" href="/contact">Plan your visit</a>
          </nav>
        </details>
        <GlassButton asChild material="tinted" size="lg" pull={false} className="village-glass-button village-glass-button--forest header-cta"><a href="/contact">Plan your visit</a></GlassButton>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <a className="brand brand--footer" href="/">
            <span className="brand__mark"><img src="/green-village-logo.png" alt="" /></span>
            <span><strong>Green Village</strong><small>Anuradhapura</small></span>
          </a>
          <p>A peaceful family homestay and local gateway to Sri Lanka&apos;s ancient capital.</p>
          <div className="footer-socials" aria-label="Follow Green Village on social media">
            <a className="social-facebook" href="https://www.facebook.com/share/1A6dHj19ND/?mibextid=wwXIfr" target="_blank" rel="noreferrer" aria-label="Facebook">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </a>
            <a className="social-instagram" href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
            </a>
            <a className="social-whatsapp" href="https://wa.me/94715935846" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp +94 71 593 5846">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.9 11.9 0 0012.05 0C5.49 0 .15 5.34.15 11.9c0 2.1.55 4.15 1.59 5.96L.05 24l6.29-1.65a11.9 11.9 0 005.7 1.45h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.23-6.17-3.43-8.42zM12.05 21.8a9.87 9.87 0 01-5.03-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.86 9.86 0 01-1.51-5.28c0-5.45 4.43-9.88 9.88-9.88a9.8 9.8 0 017 2.9 9.82 9.82 0 012.89 6.99c0 5.45-4.44 9.89-9.9 9.89zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.69.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35z"/></svg>
            </a>
          </div>
        </div>
        <div className="footer-links footer-links--desktop">
          <h3>Explore</h3>
          <a href="/stay">Stay</a>
          <a href="/experiences">Tours & experiences</a>
          <a href="/guide">Anuradhapura guide</a>
          <a href="/gallery">Gallery</a>
        </div>
        <div className="footer-links footer-links--desktop">
          <h3>Plan</h3>
          <a href="/about">About Heenkenda</a>
          <a href="/reviews">Guest impressions</a>
          <a href="/contact">Plan your visit</a>
        </div>
        <div className="footer-links footer-links--desktop">
          <h3>Book securely</h3>
          <a href="https://www.airbnb.com/rooms/13886001" target="_blank" rel="noreferrer">Homestay on Airbnb ↗</a>
          <a href="https://www.airbnb.co.uk/experiences/471573" target="_blank" rel="noreferrer">Tour on Airbnb ↗</a>
        </div>
        <details className="footer-quick-menu">
          <summary>
            <span>Quick menu</span>
            <span className="footer-quick-menu__icon" aria-hidden="true" />
          </summary>
          <div className="footer-quick-menu__panel">
            <div>
              <h3>Explore</h3>
              <a href="/stay">Stay</a>
              <a href="/experiences">Tours &amp; experiences</a>
              <a href="/guide">Anuradhapura guide</a>
              <a href="/gallery">Gallery</a>
            </div>
            <div>
              <h3>Plan</h3>
              <a href="/about">About Heenkenda</a>
              <a href="/reviews">Guest impressions</a>
              <a href="/contact">Plan your visit</a>
            </div>
            <div>
              <h3>Book securely</h3>
              <a href="https://www.airbnb.com/rooms/13886001" target="_blank" rel="noreferrer">Homestay on Airbnb ↗</a>
              <a href="https://www.airbnb.co.uk/experiences/471573" target="_blank" rel="noreferrer">Tour on Airbnb ↗</a>
            </div>
          </div>
        </details>
      </div>
      <div className="shell footer-bottom">
        <span>© 2026 Green Village Anuradhapura</span>
        <span className="footer-developer">Developed by <a aria-label="Xlogica on Facebook" href="https://www.facebook.com/share/1ChbmVignv/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer"><img src="/images/xlogica-logo.png" alt="Xlogica" width="120" height="44" loading="lazy" /><span className="footer-developer__name">Xlogica</span></a></span>
        <span>Thalawa, North Central Province, Sri Lanka</span>
      </div>
    </footer>
  );
}

