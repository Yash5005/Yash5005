'use client'
import Link from 'next/link'
import { useState } from 'react'
import { ShoppingBag, Search, Menu, X, Plus } from 'lucide-react'
import { useStore } from '@/lib/store'
import CartDrawer from '@/components/ui/CartDrawer'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const { user, cartCount } = useStore()
  const count = cartCount()

  return (
    <>
      <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur-sm border-b border-cream-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="font-display text-2xl font-semibold text-ink tracking-tight">
              Marché
            </Link>

            {/* Center nav (desktop) */}
            <nav className="hidden md:flex items-center gap-8">
              <Link href="/listings" className="text-sm text-ink-muted hover:text-ink transition-colors">
                Browse
              </Link>
              <Link href="/listings?category=featured" className="text-sm text-ink-muted hover:text-ink transition-colors">
                Featured
              </Link>
              <Link href="/sell" className="text-sm text-ink-muted hover:text-ink transition-colors">
                Sell
              </Link>
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-2">
              {/* Search toggle */}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 hover:bg-cream-dark rounded-sm transition-colors"
                aria-label="Search"
              >
                <Search size={18} />
              </button>

              {/* Cart */}
              <button
                onClick={() => setCartOpen(true)}
                className="relative p-2 hover:bg-cream-dark rounded-sm transition-colors"
                aria-label="Cart"
              >
                <ShoppingBag size={18} />
                {count > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-accent text-white text-[10px] font-medium w-4 h-4 rounded-full flex items-center justify-center">
                    {count}
                  </span>
                )}
              </button>

              {/* Sell CTA */}
              <Link
                href="/sell"
                className="hidden md:flex items-center gap-1.5 btn-primary text-sm py-2 px-4"
              >
                <Plus size={14} />
                List item
              </Link>

              {/* User avatar */}
              {user && (
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-8 h-8 rounded-full border border-cream-border object-cover cursor-pointer"
                />
              )}

              {/* Mobile menu */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="md:hidden p-2 hover:bg-cream-dark rounded-sm"
              >
                {menuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>

          {/* Search bar */}
          {searchOpen && (
            <div className="pb-3 animate-fade-up">
              <input
                autoFocus
                type="search"
                placeholder="Search listings…"
                className="input text-sm"
              />
            </div>
          )}
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-cream-border bg-cream px-4 py-4 flex flex-col gap-3 animate-fade-up">
            <Link href="/listings" className="text-sm font-medium" onClick={() => setMenuOpen(false)}>Browse</Link>
            <Link href="/listings?category=featured" className="text-sm font-medium" onClick={() => setMenuOpen(false)}>Featured</Link>
            <Link href="/sell" className="text-sm font-medium" onClick={() => setMenuOpen(false)}>Sell</Link>
          </div>
        )}
      </header>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  )
}
