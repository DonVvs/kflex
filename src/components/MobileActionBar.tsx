import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, Package } from 'lucide-react'

/**
 * Sticky bottom action bar displayed exclusively on mobile (< md) so buyers can
 * explore products or jump straight into Request a Quote with one thumb tap.
 */
export function MobileActionBar() {
  const { pathname } = useLocation()
  const hidden =
    pathname.startsWith('/quote') ||
    pathname.startsWith('/contact') ||
    pathname.startsWith('/company-profile')

  if (hidden) return null

  return (
    <div className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-[#161C23]/94 px-3 pb-[max(0.65rem,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur-xl md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <Link
          to="/products"
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 text-xs font-bold text-white transition-colors active:bg-white/20"
        >
          <Package className="h-3.5 w-3.5 text-[#FF2438]" /> Products
        </Link>
        <Link
          to="/quote"
          className="btn-shine inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#E30016] px-3 text-xs font-bold text-white shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] active:bg-[#B80012]"
        >
          Request a Quote <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  )
}
