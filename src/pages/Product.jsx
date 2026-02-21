import { useState, useRef, useMemo } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { useGetProductByIdQuery, useGetProductsQuery } from '../store/api/productsApi'
import { addToCart } from '../store/slices/cartSlice'
import Header from '../components/kicks/Header'
import Footer from '../components/kicks/Footer'
import ProductFilters, { buildProductsFilterParams } from '../components/kicks/ProductFilters'
import ProductImage from '../components/kicks/ProductImage'
import LoadingSpinner from '../components/LoadingSpinner'

const SIZES = [38, 39, 40, 41, 42, 43, 44, 45, 46, 47]

export default function ProductPage() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [selectedColor, setSelectedColor] = useState(0)
  const [selectedSize, setSelectedSize] = useState(39)
  const [gender, setGender] = useState('all')
  const [titleFilter, setTitleFilter] = useState('')
  const [priceFilter, setPriceFilter] = useState('')
  const carouselRef = useRef(null)

  const filterParams = useMemo(
    () =>
      buildProductsFilterParams({
        gender,
        title: titleFilter,
        price: priceFilter,
      }),
    [gender, titleFilter, priceFilter]
  )

  const handleClearFilters = () => {
    setGender('all')
    setTitleFilter('')
    setPriceFilter('')
  }

  const { data: product, isLoading, error } = useGetProductByIdQuery(id, { skip: !id })
  const { data: allProducts } = useGetProductsQuery(
    Object.keys(filterParams).length ? filterParams : undefined
  )
  const relatedList = Array.isArray(allProducts)
    ? allProducts.filter((p) => p.id !== product?.id).slice(0, 8)
    : []

  const scrollCarousel = (dir) => {
    if (!carouselRef.current) return
    const width = carouselRef.current.offsetWidth
    carouselRef.current.scrollBy({ left: dir * width * 0.8, behavior: 'smooth' })
  }

  if (isLoading) return <LoadingSpinner />
  if (error || !product) {
    return (
      <div className="min-h-screen bg-[#f8f8f8]">
        <Header />
        <div className="max-w-7xl mx-auto px-6 py-20 text-center">
          <p className="text-red-600">Product not found.</p>
          <Link to="/" className="text-[#2563eb] underline mt-2 inline-block">Back to home</Link>
        </div>
      </div>
    )
  }

  const images = Array.isArray(product.images) && product.images.length
    ? product.images
    : ['https://placehold.co/600x400']
  const displayImages = []
  for (let i = 0; i < 4; i++) {
    displayImages.push(images[i % images.length])
  }

  return (
    <div className="min-h-screen bg-[#f8f8f8]">
      <Header />

      {/* Main product section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10">
          {/* Left: Image gallery 2x2 */}
          <div className="grid grid-cols-2 gap-2 sm:gap-3">
            {displayImages.slice(0, 4).map((img, i) => (
              <div key={i} className="relative aspect-square rounded-xl overflow-hidden bg-white shadow-sm">
                {i === 0 && (
                  <span className="absolute top-3 left-3 z-10 rounded bg-[#2563eb] text-white text-xs font-bold px-2 py-1">
                    New
                  </span>
                )}
                <img
                  src={typeof img === 'string' ? img : img?.url}
                  alt={`${product.title} ${i + 1}`}
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = 'https://placehold.co/600x400' }}
                />
              </div>
            ))}
          </div>

          {/* Right: Product info */}
          <div className="flex flex-col">
            <span className="rounded bg-[#2563eb] text-white text-xs font-bold px-2 py-1 w-fit mb-2">
              New Release
            </span>
            <h1 className="text-xl sm:text-2xl font-bold text-[#2d2d2d] uppercase tracking-tight mb-1 line-clamp-2">
              {product.title}
            </h1>
            <p className="text-[#2563eb] text-lg sm:text-xl font-semibold mb-4 sm:mb-6">${Number(product.price).toFixed(2)}</p>

            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-[#2d2d2d]">COLOR</span>
              </div>
              <div className="flex gap-2">
                {['#1e3a5f', '#6b7c3d'].map((hex, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setSelectedColor(i)}
                    className={`w-8 h-8 rounded-full border-2 ${selectedColor === i ? 'border-[#2d2d2d]' : 'border-gray-300'}`}
                    style={{ backgroundColor: hex }}
                    aria-label={`Color ${i + 1}`}
                  />
                ))}
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-[#2d2d2d]">SIZE</span>
                <button type="button" className="text-sm text-[#2563eb] underline">SIZE CHART</button>
              </div>
              <div className="flex flex-wrap gap-2">
                {SIZES.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg text-sm font-medium touch-manipulation ${
                      selectedSize === size
                        ? 'bg-[#2d2d2d] text-white'
                        : 'bg-gray-200 text-[#2d2d2d] hover:bg-gray-300'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3 mb-8">
              <button
                type="button"
                onClick={() => {
                  dispatch(addToCart({ id: product.id, title: product.title, price: product.price, image: product.images?.[0] }))
                  navigate('/cart')
                }}
                className="w-full rounded-xl bg-[#2d2d2d] text-white font-semibold py-3.5 px-4 flex items-center justify-center gap-2 touch-manipulation"
              >
                ADD TO CART
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </button>
              <button
                type="button"
                className="w-full rounded-xl bg-[#2563eb] text-white font-semibold py-3.5 touch-manipulation"
              >
                BUY IT NOW
              </button>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-sm font-bold text-[#2d2d2d] uppercase mb-2">About the product</h3>
              <p className="text-sm text-[#2d2d2d] mb-2">Shadow Navy / Army Green</p>
              <p className="text-sm text-gray-600 mb-3">
                This product is excluded from all promotional discounts and offers.
              </p>
              <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
                <li>Pay over time in interest-free installments with Affirm, Klarna or Afterpay.</li>
                <li>Join adiClub to get unlimited free standard shipping, returns, & exchanges.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Product Filters — GET https://api.escuelajs.co/api/v1/products?title=...&price=... */}
      <ProductFilters
        gender={gender}
        title={titleFilter}
        price={priceFilter}
        onGenderChange={setGender}
        onTitleChange={setTitleFilter}
        onPriceChange={setPriceFilter}
        onClear={handleClearFilters}
      />

      {/* You may also like */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 bg-[#f8f8f8]">
        <div className="flex items-center justify-between gap-2 mb-4 sm:mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-[#2d2d2d]">You may also like</h2>
          <div className="flex gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollCarousel(-1)}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-50 touch-manipulation"
              aria-label="Previous"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => scrollCarousel(1)}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-50 touch-manipulation"
              aria-label="Next"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
        <div
          ref={carouselRef}
          className="flex gap-4 sm:gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0"
        >
          {relatedList.map((p) => (
            <Link
              key={p.id}
              to={`/product/${p.id}`}
              className="snap-start shrink-0 w-[200px] sm:w-[240px] rounded-xl bg-white border border-gray-200 shadow-sm overflow-hidden flex flex-col group"
            >
              <div className="relative aspect-square bg-gray-50">
                <span className="absolute top-2 left-2 z-10 rounded bg-[#2563eb] text-white text-xs font-bold px-2 py-0.5">
                  New
                </span>
                <ProductImage product={p} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
              </div>
              <div className="p-3 flex flex-col flex-1">
                <h3 className="text-sm font-semibold text-[#2d2d2d] line-clamp-2 mb-2">{p.title}</h3>
                <span className="mt-auto rounded-lg bg-[#2d2d2d] text-white text-center text-sm font-medium py-2">
                  VIEW PRODUCT - ${Number(p.price).toFixed(0)}
                </span>
              </div>
            </Link>
          ))}
        </div>
        <div className="flex justify-center gap-2 mt-4">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-[#2563eb]' : 'bg-gray-300'}`}
            />
          ))}
        </div>
      </section>

      {/* Join our Kicksplus Club */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="rounded-xl sm:rounded-2xl bg-[#2563eb] p-6 sm:p-8 md:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="min-w-0">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight mb-1">
              JOIN OUR KICKSPLUS CLUB & GET 15% OFF
            </h2>
            <p className="text-white/90 text-sm mb-4">Sign up for free! Join the community.</p>
            <form className="flex flex-col sm:flex-row flex-wrap gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Email address"
                className="rounded-xl bg-white/20 placeholder:text-white/80 text-white px-4 py-2.5 min-w-[220px] border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50"
              />
              <button
                type="submit"
                className="rounded-xl bg-[#2d2d2d] text-white font-semibold px-5 py-2.5 uppercase text-sm"
              >
                Submit
              </button>
            </form>
          </div>
          <div className="text-white font-bold text-3xl tracking-tight flex items-center">
            K<span className="relative inline-block">i<span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#f97316]" /></span>CKS
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
