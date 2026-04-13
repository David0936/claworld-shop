import Link from 'next/link';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer-grid">
          <div className="site-footer-brand">
            <div className="site-footer-logo">
              <svg width="20" height="20" viewBox="0 0 22 22" fill="none">
                <rect x="2" y="2" width="8" height="8" rx="2" fill="#FF385C"/>
                <rect x="12" y="2" width="8" height="8" rx="2" fill="#A8C4A0"/>
                <rect x="2" y="12" width="8" height="8" rx="2" fill="#9BB5C8"/>
                <rect x="12" y="12" width="8" height="8" rx="2" fill="#C4A882"/>
              </svg>
              <span>CWORLD</span>
            </div>
            <p className="site-footer-tagline">
              AI World Visual Assets Marketplace. Build your dream digital world.
            </p>
          </div>

          <div className="site-footer-links">
            <div className="site-footer-col">
              <h4>Marketplace</h4>
              <Link href="/marketplace">All Products</Link>
              <Link href="/spaces">Spaces</Link>
              <Link href="/characters">Characters</Link>
              <Link href="/pets">Pets</Link>
            </div>
            <div className="site-footer-col">
              <h4>Tools</h4>
              <Link href="/diy">DIY Lab</Link>
              <Link href="/updates">Updates</Link>
              <Link href="/my-assets">My Assets</Link>
            </div>
            <div className="site-footer-col">
              <h4>Support</h4>
              <Link href="/faq">FAQ</Link>
              <a href="https://feishu.cn" target="_blank" rel="noopener noreferrer">Join Community</a>
              <a href="mailto:support@claworld.cc">Contact Us</a>
            </div>
          </div>
        </div>

        <div className="site-footer-bottom">
          <p>© 2026 Claworld. All rights reserved.</p>
          <div className="site-footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">License Agreement</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
