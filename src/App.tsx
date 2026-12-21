import { BrowserRouter, Navigate, Route, Routes, Link } from 'react-router-dom'
import { Layout } from './components/Layout'
import { HomePage } from './pages/HomePage'
import { AboutPage } from './pages/AboutPage'
import { ProductsOverviewPage } from './pages/ProductsOverviewPage'
import { ProductDetailPage } from './pages/ProductDetailPage'
import { IndustriesOverviewPage } from './pages/IndustriesOverviewPage'
import { IndustryDetailPage } from './pages/IndustryDetailPage'
import { ManufacturingPage } from './pages/ManufacturingPage'
import { QualityPage } from './pages/QualityPage'
import { SustainabilityPage } from './pages/SustainabilityPage'
import { QuotePage } from './pages/QuotePage'
import { CompanyProfilePage } from './pages/CompanyProfilePage'

function NotFoundPage() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center justify-center px-5 py-28 text-center">
      <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#E30016]">404 · Page Not Found</span>
      <h1 className="mt-3 text-4xl font-extrabold text-[#161C23]">We couldn’t find that page.</h1>
      <p className="mt-3 text-sm text-[#4A5460]">
        Explore our product formats or head back to the Kflex homepage.
      </p>
      <div className="mt-7 flex gap-3">
        <Link to="/" className="rounded-md bg-[#161C23] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#E30016]">
          Home
        </Link>
        <Link
          to="/products"
          className="rounded-md border border-[#D9DDE0] px-5 py-2.5 text-sm font-semibold text-[#161C23] hover:bg-[#F5F4F1]"
        >
          Products
        </Link>
      </div>
    </section>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/products" element={<ProductsOverviewPage />} />
          <Route path="/products/:slug" element={<ProductDetailPage />} />
          <Route path="/industries" element={<IndustriesOverviewPage />} />
          <Route path="/industries/:slug" element={<IndustryDetailPage />} />
          <Route path="/manufacturing" element={<ManufacturingPage />} />
          <Route path="/quality-and-certifications" element={<QualityPage />} />
          <Route path="/sustainability" element={<SustainabilityPage />} />
          <Route path="/quote" element={<QuotePage mode="quote" />} />
          <Route path="/contact" element={<QuotePage mode="contact" />} />
          <Route path="/company-profile" element={<CompanyProfilePage />} />

          {/* Legacy URL redirects (Brief §9 Technical SEO) */}
          <Route path="/Products" element={<Navigate to="/products" replace />} />
          <Route path="/About" element={<Navigate to="/about" replace />} />
          <Route path="/Contact" element={<Navigate to="/contact" replace />} />
          <Route path="/quality" element={<Navigate to="/quality-and-certifications" replace />} />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App
