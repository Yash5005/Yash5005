'use client'
import { useState } from 'react'
import { TrendingUp, ShoppingBag, Star, Eye, Plus, MoreHorizontal, CheckCircle, Clock, XCircle } from 'lucide-react'
import { LISTINGS } from '@/lib/data'
import Link from 'next/link'

const STATS = [
  { label: 'Total revenue', value: '$4,820', change: '+12%', icon: <TrendingUp size={16} /> },
  { label: 'Items sold', value: '23', change: '+4 this month', icon: <ShoppingBag size={16} /> },
  { label: 'Avg. rating', value: '4.9', change: '48 reviews', icon: <Star size={16} /> },
  { label: 'Profile views', value: '1,240', change: '+8% this week', icon: <Eye size={16} /> },
]

const ORDERS = [
  { id: 'ORD-8821', item: 'Mid-Century Walnut Credenza', buyer: 'Sam Torres', amount: 1240, status: 'shipped', date: 'May 28' },
  { id: 'ORD-8790', item: 'Vintage Patagonia Fleece', buyer: 'Lena Müller', amount: 145, status: 'pending', date: 'May 25' },
  { id: 'ORD-8754', item: 'Handmade Stoneware Mug Set', buyer: 'Kai Nakamura', amount: 128, status: 'completed', date: 'May 22' },
  { id: 'ORD-8711', item: 'Leica M6 Film Camera', buyer: 'Oliver Shaw', amount: 2800, status: 'completed', date: 'May 18' },
  { id: 'ORD-8688', item: 'Original Oil Painting', buyer: 'Priya Rao', amount: 380, status: 'cancelled', date: 'May 15' },
]

const STATUS_CONFIG = {
  shipped:   { label: 'Shipped',   color: 'bg-blue-50 text-blue-700',    icon: <Clock size={11} /> },
  pending:   { label: 'Pending',   color: 'bg-gold-light text-gold',      icon: <Clock size={11} /> },
  completed: { label: 'Completed', color: 'bg-green-50 text-green-700',  icon: <CheckCircle size={11} /> },
  cancelled: { label: 'Cancelled', color: 'bg-red-50 text-red-600',      icon: <XCircle size={11} /> },
}

const MY_LISTINGS = LISTINGS.slice(0, 4)

export default function DashboardPage() {
  const [tab, setTab] = useState<'overview' | 'listings' | 'orders' | 'messages'>('overview')

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-semibold">Seller dashboard</h1>
          <p className="text-ink-muted text-sm mt-1">Welcome back, Clara Voss</p>
        </div>
        <Link href="/sell" className="btn-primary flex items-center gap-2 text-sm">
          <Plus size={14} /> New listing
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-cream-border mb-8">
        {(['overview', 'listings', 'orders', 'messages'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2.5 text-sm font-medium capitalize transition-colors border-b-2 -mb-px ${
              tab === t ? 'border-ink text-ink' : 'border-transparent text-ink-muted hover:text-ink'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Overview tab */}
      {tab === 'overview' && (
        <div className="space-y-8 animate-fade-up">
          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {STATS.map((s) => (
              <div key={s.label} className="card p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-ink-muted uppercase tracking-widest">{s.label}</span>
                  <span className="text-ink-muted">{s.icon}</span>
                </div>
                <p className="font-display text-2xl font-semibold">{s.value}</p>
                <p className="text-xs text-ink-muted mt-1">{s.change}</p>
              </div>
            ))}
          </div>

          {/* Recent orders */}
          <div>
            <h2 className="font-medium text-base mb-4">Recent orders</h2>
            <div className="card overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-cream-border bg-cream-dark/50">
                    <th className="text-left px-4 py-3 text-xs font-medium text-ink-muted">Order</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-ink-muted hidden md:table-cell">Item</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-ink-muted hidden lg:table-cell">Buyer</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-ink-muted">Amount</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-ink-muted">Status</th>
                    <th className="px-4 py-3" />
                  </tr>
                </thead>
                <tbody>
                  {ORDERS.map((order, i) => {
                    const s = STATUS_CONFIG[order.status as keyof typeof STATUS_CONFIG]
                    return (
                      <tr key={order.id} className={`border-b border-cream-border last:border-0 hover:bg-cream-dark/30 transition-colors`}>
                        <td className="px-4 py-3">
                          <p className="font-mono text-xs text-ink-muted">{order.id}</p>
                          <p className="text-xs text-ink-muted mt-0.5">{order.date}</p>
                        </td>
                        <td className="px-4 py-3 hidden md:table-cell">
                          <p className="text-sm truncate max-w-[180px]">{order.item}</p>
                        </td>
                        <td className="px-4 py-3 hidden lg:table-cell text-sm text-ink-muted">{order.buyer}</td>
                        <td className="px-4 py-3 font-semibold text-sm">${order.amount.toLocaleString()}</td>
                        <td className="px-4 py-3">
                          <span className={`badge gap-1 text-[10px] ${s.color}`}>
                            {s.icon}{s.label}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <button className="text-ink-muted hover:text-ink transition-colors">
                            <MoreHorizontal size={15} />
                          </button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Listings tab */}
      {tab === 'listings' && (
        <div className="animate-fade-up">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {MY_LISTINGS.map((listing) => (
              <div key={listing.id} className="card overflow-hidden group">
                <div className="relative aspect-[4/3] bg-cream-dark overflow-hidden">
                  <img src={listing.images[0]} alt={listing.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <Link href={`/listing/${listing.id}`} className="bg-white text-ink text-xs font-medium px-3 py-1.5 rounded-sm">
                      View listing
                    </Link>
                  </div>
                </div>
                <div className="p-3">
                  <p className="text-sm font-medium line-clamp-1">{listing.title}</p>
                  <div className="flex items-center justify-between mt-1.5">
                    <span className="font-display font-semibold">${listing.price.toLocaleString()}</span>
                    <span className="badge bg-green-50 text-green-700 text-[10px]">Active</span>
                  </div>
                </div>
              </div>
            ))}

            {/* Add new */}
            <Link href="/sell" className="border-2 border-dashed border-cream-border rounded-sm flex flex-col items-center justify-center gap-2 aspect-[4/3] hover:border-accent/50 hover:bg-accent-light/30 transition-colors text-ink-muted hover:text-accent">
              <Plus size={22} />
              <span className="text-sm font-medium">Add listing</span>
            </Link>
          </div>
        </div>
      )}

      {/* Orders tab */}
      {tab === 'orders' && (
        <div className="animate-fade-up card overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-cream-border bg-cream-dark/50">
                <th className="text-left px-4 py-3 text-xs font-medium text-ink-muted">Order</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-ink-muted">Item</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-ink-muted hidden md:table-cell">Buyer</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-ink-muted">Amount</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-ink-muted">Status</th>
              </tr>
            </thead>
            <tbody>
              {ORDERS.map((order) => {
                const s = STATUS_CONFIG[order.status as keyof typeof STATUS_CONFIG]
                return (
                  <tr key={order.id} className="border-b border-cream-border last:border-0 hover:bg-cream-dark/30 transition-colors">
                    <td className="px-4 py-3">
                      <p className="font-mono text-xs">{order.id}</p>
                      <p className="text-xs text-ink-muted">{order.date}</p>
                    </td>
                    <td className="px-4 py-3 max-w-[160px]">
                      <p className="truncate text-sm">{order.item}</p>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell text-sm text-ink-muted">{order.buyer}</td>
                    <td className="px-4 py-3 font-semibold">${order.amount.toLocaleString()}</td>
                    <td className="px-4 py-3">
                      <span className={`badge gap-1 text-[10px] ${s.color}`}>{s.icon}{s.label}</span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Messages tab */}
      {tab === 'messages' && (
        <div className="animate-fade-up space-y-2">
          {LISTINGS.slice(0, 3).map((listing) => (
            <div key={listing.id} className="card p-4 flex items-center gap-4 hover:bg-cream-dark/30 cursor-pointer transition-colors">
              <img src={listing.seller.avatar} alt="" className="w-10 h-10 rounded-full object-cover" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-sm">{listing.seller.name}</p>
                  <span className="text-xs text-ink-muted">2h ago</span>
                </div>
                <p className="text-xs text-ink-muted truncate mt-0.5">Re: {listing.title}</p>
                <p className="text-xs text-ink-muted/70 truncate">Is this still available?</p>
              </div>
              <span className="w-2 h-2 rounded-full bg-accent flex-shrink-0" />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
