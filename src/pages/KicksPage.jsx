import Header from '../components/kicks/Header'
import Hero from '../components/kicks/Hero'
import NewDrops from '../components/kicks/NewDrops'
import Categories from '../components/kicks/Categories'
import Reviews from '../components/kicks/Reviews'
import PromoBanner from '../components/kicks/PromoBanner'
import Footer from '../components/kicks/Footer'

export default function KicksPage() {
  return (
    <div className="min-h-screen bg-[#e8e8e8]">
      <Header />
      <main>
        <Hero />
        <NewDrops />
        <Categories />
        <Reviews />
        <PromoBanner />
        <Footer />
      </main>
    </div>
  )
}
