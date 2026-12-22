import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { KFlexLogo } from './KFlexLogo'
import { PRODUCTS } from '../data/products'
import { INDUSTRIES } from '../data/industries'
import { EASE_PREMIUM } from './MotionPrimitives'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [introActive, setIntroActive] = useState(() => window.location.pathname === '/')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState<'products' | 'industries' | null>(null)
  const [mobileSection, setMobileSection] = useState<'products' | 'industries' | null>(null)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      const hero = document.querySelector('#home-hero')
      const intro = document.querySelector('.home-scroll-intro')
      const triggerEl = hero ?? intro
      const introRect = triggerEl?.getBoundingClientRect()
      // Reveal the navbar once the split hero enters the top ~22% of the viewport (matching screenshot)
      const isIntroCovering =
        location.pathname === '/' &&
        !!introRect &&
        (hero ? introRect.top > 180 : introRect.bottom > 180)
      setIntroActive(isIntroCovering)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [location.pathname])

  useEffect(() => {
    setMobileOpen(false)
    setOpenMenu(null)
  }, [location.pathname])

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative py-2 text-sm font-medium transition-colors whitespace-nowrap ${
      isActive ? 'text-[#E30016]' : 'text-[#161C23]/80 hover:text-[#161C23]'
    }`

  return (
    <header
      aria-hidden={introActive}
      inert={introActive}
      className={`${location.pathname === '/' ? 'fixed' : 'sticky'} top-0 z-50 w-full transition-transform duration-300 ${introActive ? '-translate-y-full' : 'translate-y-0'} ${
        scrolled
          ? 'border-b border-[#D9DDE0]/90 bg-[#F5F4F1]/92 backdrop-blur-xl shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)]'
          : 'border-b border-[#D9DDE0]/60 bg-white'
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link to="/" className="shrink-0 py-1 transition-transform hover:scale-[1.02]" aria-label="Kflex Home">
          <KFlexLogo variant="light" className="h-[26px] w-auto sm:h-[29px]" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 lg:flex xl:gap-7" aria-label="Main navigation">
          {[
            { to: '/about', label: 'About' },
          ].map((item) => (
            <NavLink key={item.to} to={item.to} className={navLinkClass}>
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-bar"
                      className="absolute inset-x-0 -bottom-[1px] h-[2px] rounded-full bg-[#E30016]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}

          {/* Products Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('products')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <Link
              to="/products"
              onClick={() => setOpenMenu(null)}
              className={`relative inline-flex items-center gap-1 py-2 text-sm font-medium transition-colors ${
                location.pathname.startsWith('/products')
                  ? 'text-[#E30016]'
                  : 'text-[#161C23]/80 hover:text-[#161C23]'
              }`}
            >
              <span>Products</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  openMenu === 'products' ? 'rotate-180 text-[#E30016]' : 'text-[#56606C]'
                }`}
              />
              {location.pathname.startsWith('/products') && (
                <motion.span
                  layoutId="nav-active-bar"
                  className="absolute inset-x-0 -bottom-[1px] h-[2px] rounded-full bg-[#E30016]"
                />
              )}
            </Link>

            <AnimatePresence>
              {openMenu === 'products' && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: EASE_PREMIUM }}
                  className="absolute left-1/2 top-full w-[590px] -translate-x-1/2 pt-2.5"
                >
                  <div className="overflow-hidden rounded-2xl border border-[#D9DDE0] bg-white p-3 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06),0px_1px_1px_-0.5px_rgba(0,0,0,0.06),0px_3px_3px_-1.5px_rgba(0,0,0,0.06),_0px_6px_6px_-3px_rgba(0,0,0,0.06),0px_12px_12px_-6px_rgba(0,0,0,0.06),0px_24px_24px_-12px_rgba(0,0,0,0.06)]">
                    <div className="grid grid-cols-2 gap-1.5">
                      {PRODUCTS.map((product) => (
                        <Link
                          key={product.slug}
                          to={`/products/${product.slug}`}
                          className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-[#F5F4F1]"
                        >
                          <img
                            src={product.image}
                            alt={product.name}
                            className="h-12 w-14 shrink-0 rounded-lg object-cover bg-[#EAE8E3] transition-transform duration-300 group-hover:scale-105"
                          />
                          <div className="min-w-0">
                            <p className="text-[13px] font-bold leading-snug text-[#161C23] group-hover:text-[#E30016]">
                              {product.shortName}
                            </p>
                            <p className="mt-0.5 line-clamp-2 text-[11.5px] leading-snug text-[#4A5460]">
                              {product.category}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                    <div className="mt-2 flex items-center justify-between border-t border-[#D9DDE0] px-2.5 pt-2.5">
                      <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#56606C]">
                        6 core flexible formats
                      </span>
                      <Link
                        to="/products"
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#E30016] hover:text-[#B80012]"
                      >
                        View all products <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Industries Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('industries')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <Link
              to="/industries"
              onClick={() => setOpenMenu(null)}
              className={`relative inline-flex items-center gap-1 py-2 text-sm font-medium transition-colors ${
                location.pathname.startsWith('/industries')
                  ? 'text-[#E30016]'
                  : 'text-[#161C23]/80 hover:text-[#161C23]'
              }`}
            >
              <span>Industries</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  openMenu === 'industries' ? 'rotate-180 text-[#E30016]' : 'text-[#56606C]'
                }`}
              />
              {location.pathname.startsWith('/industries') && (
                <motion.span
                  layoutId="nav-active-bar"
                  className="absolute inset-x-0 -bottom-[1px] h-[2px] rounded-full bg-[#E30016]"
                />
              )}
            </Link>

            <AnimatePresence>
              {openMenu === 'industries' && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: EASE_PREMIUM }}
                  className="absolute left-1/2 top-full w-[330px] -translate-x-1/2 pt-2.5"
                >
                  <div className="rounded-2xl border border-[#D9DDE0] bg-white p-2.5 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06),0px_1px_1px_-0.5px_rgba(0,0,0,0.06),0px_3px_3px_-1.5px_rgba(0,0,0,0.06),_0px_6px_6px_-3px_rgba(0,0,0,0.06),0px_12px_12px_-6px_rgba(0,0,0,0.06),0px_24px_24px_-12px_rgba(0,0,0,0.06)]">
                    <div className="flex flex-col gap-0.5">
                      {INDUSTRIES.map((ind) => (
                        <Link
                          key={ind.slug}
                          to={`/industries/${ind.slug}`}
                          className="group flex items-center justify-between rounded-xl px-3 py-2.5 transition-colors hover:bg-[#F5F4F1]"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="font-mono text-[10.5px] font-medium text-[#E30016]">{ind.index}</span>
                            <span className="text-[13px] font-semibold text-[#161C23] group-hover:text-[#E30016]">
                              {ind.name}
                            </span>
                          </div>
                          <ArrowRight className="h-3.5 w-3.5 -translate-x-1 text-[#E30016] opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {[
            { to: '/manufacturing', label: 'Manufacturing' },
            { to: '/quality-and-certifications', label: 'Quality' },
            { to: '/sustainability', label: 'Sustainability' },
          ].map((item) => (
            <NavLink key={item.to} to={item.to} className={navLinkClass}>
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-bar"
                      className="absolute inset-x-0 -bottom-[1px] h-[2px] rounded-full bg-[#E30016]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="hidden text-sm font-medium text-[#4A5460] transition-colors hover:text-[#161C23] xl:inline-flex"
          >
            Contact
          </Link>
          <Link
            to="/quote"
            className="btn-shine inline-flex items-center justify-center rounded-lg bg-[#E30016] px-4 py-2.5 text-sm font-bold text-white shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] transition-all hover:bg-[#B80012] active:scale-[0.97]"
          >
            Request a Quote
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#D9DDE0] text-[#161C23] transition-colors hover:bg-[#F5F4F1] lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE_PREMIUM }}
            className="overflow-hidden border-t border-[#D9DDE0] bg-white lg:hidden"
          >
            <nav className="mx-auto max-w-7xl divide-y divide-[#EAE8E3] px-5 py-3" aria-label="Mobile navigation">
              <Link to="/" className="block py-3.5 text-[15px] font-semibold text-[#161C23]">
                Home
              </Link>
              <Link to="/about" className="block py-3.5 text-[15px] font-semibold text-[#161C23]">
                About Kflex
              </Link>

              <div className="py-1">
                <button
                  type="button"
                  onClick={() => setMobileSection((s) => (s === 'products' ? null : 'products'))}
                  className="flex w-full items-center justify-between py-2.5 text-[15px] font-semibold text-[#161C23]"
                >
                  <span>Products</span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#56606C] transition-transform ${
                      mobileSection === 'products' ? 'rotate-180 text-[#E30016]' : ''
                    }`}
                  />
                </button>
                {mobileSection === 'products' && (
                  <div className="space-y-1 pb-3 pl-3">
                    <Link to="/products" className="block py-1.5 text-sm font-bold text-[#E30016]">
                      All Products Overview
                    </Link>
                    {PRODUCTS.map((p) => (
                      <Link key={p.slug} to={`/products/${p.slug}`} className="block py-1.5 text-sm text-[#4A5460]">
                        {p.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div className="py-1">
                <button
                  type="button"
                  onClick={() => setMobileSection((s) => (s === 'industries' ? null : 'industries'))}
                  className="flex w-full items-center justify-between py-2.5 text-[15px] font-semibold text-[#161C23]"
                >
                  <span>Industries</span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#56606C] transition-transform ${
                      mobileSection === 'industries' ? 'rotate-180 text-[#E30016]' : ''
                    }`}
                  />
                </button>
                {mobileSection === 'industries' && (
                  <div className="space-y-1 pb-3 pl-3">
                    <Link to="/industries" className="block py-1.5 text-sm font-bold text-[#E30016]">
                      All Industries Overview
                    </Link>
                    {INDUSTRIES.map((i) => (
                      <Link key={i.slug} to={`/industries/${i.slug}`} className="block py-1.5 text-sm text-[#4A5460]">
                        {i.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link to="/manufacturing" className="block py-3.5 text-[15px] font-semibold text-[#161C23]">
                Manufacturing
              </Link>
              <Link to="/quality-and-certifications" className="block py-3.5 text-[15px] font-semibold text-[#161C23]">
                Quality and Certifications
              </Link>
              <Link to="/sustainability" className="block py-3.5 text-[15px] font-semibold text-[#161C23]">
                Sustainability
              </Link>
              <Link to="/company-profile" className="block py-3.5 text-[15px] font-semibold text-[#161C23]">
                Company Profile (PDF)
              </Link>
              <div className="grid grid-cols-2 gap-3 pt-4 pb-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-lg border border-[#D9DDE0] px-4 py-3 text-sm font-bold text-[#161C23]"
                >
                  Contact Us
                </Link>
                <Link
                  to="/quote"
                  className="btn-shine inline-flex items-center justify-center rounded-lg bg-[#E30016] px-4 py-3 text-sm font-bold text-white"
                >
                  Request a Quote
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
