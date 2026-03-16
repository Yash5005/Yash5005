import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-cream-border bg-cream-dark mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <span className="font-display text-xl font-semibold">Marché</span>
            <p className="mt-2 text-sm text-ink-muted leading-relaxed">
              A curated marketplace for unique goods. Buy and sell with confidence.
            </p>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-ink-muted mb-3">Shop</p>
            <ul className="space-y-2 text-sm text-ink-muted">
              <li><Link href="/listings" className="hover:text-ink transition-colors">All listings</Link></li>
              <li><Link href="/listings?category=featured" className="hover:text-ink transition-colors">Featured</Link></li>
              <li><Link href="/listings?sort=recent" className="hover:text-ink transition-colors">New arrivals</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-ink-muted mb-3">Sell</p>
            <ul className="space-y-2 text-sm text-ink-muted">
              <li><Link href="/sell" className="hover:text-ink transition-colors">List an item</Link></li>
              <li><Link href="/dashboard" className="hover:text-ink transition-colors">Seller dashboard</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-ink-muted mb-3">Help</p>
            <ul className="space-y-2 text-sm text-ink-muted">
              <li><Link href="/help" className="hover:text-ink transition-colors">Buyer protection</Link></li>
              <li><Link href="/help" className="hover:text-ink transition-colors">Shipping guide</Link></li>
              <li><Link href="/help" className="hover:text-ink transition-colors">Contact</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-cream-border flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-ink-muted">
          <span>© 2024 Marché. All rights reserved.</span>
          <span>Terms · Privacy · Cookies</span>
        </div>
      </div>
    </footer>
  )
}
