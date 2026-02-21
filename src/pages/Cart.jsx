import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { selectCartItems, removeFromCart, updateQuantity } from '../store/slices/cartSlice'
import { useGetProductsQuery } from '../store/api/productsApi'
import Header from '../components/kicks/Header'
import Footer from '../components/kicks/Footer'
import ProductImage from '../components/kicks/ProductImage'

const DELIVERY = 6.99

export default function CartPage() {
  const dispatch = useDispatch()
  const items = useSelector(selectCartItems)
  const [sizeByItem, setSizeByItem] = useState({})
  const carouselRef = useRef(null)

  const { data: allProducts } = useGetProductsQuery()
  const relatedList = Array.isArray(allProducts) ? allProducts.slice(0, 8) : []

  const subtotal = items.reduce((sum, i) => sum + (i.price || 0) * (i.quantity || 1), 0)
  const total = subtotal + DELIVERY
  const itemCount = items.reduce((s, i) => s + (i.quantity || 1), 0)

  const scrollCarousel = (dir) => {
    if (!carouselRef.current) return
    carouselRef.current.scrollBy({ left: dir * 260, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-[#f8f8f8]">
      <Header />

      {/* Saving to celebrate banner */}
      <section className="bg-[#f8f8f8] border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <h2 className="font-bold text-[#2d2d2d] text-base sm:text-lg">Saving to celebrate</h2>
          <p className="text-xs sm:text-sm text-gray-600 mt-0.5">
            Enjoy up to 60% off thousands of styles during the End of Year sale - while supplies last. No code needed.{' '}
            <Link to="#" className="text-[#2563eb] underline">Join us</Link> or{' '}
            <Link to="#" className="text-[#2563eb] underline">Sign-in</Link>
          </p>
        </div>
      </section>

      {/* Main: Your Bag + Order Summary */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 sm:gap-8">
          {/* Left: Your Bag */}
          <div className="lg:col-span-3 order-2 lg:order-1">
            <div className="bg-white rounded-xl sm:rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6">
              <h2 className="text-xl font-bold text-[#2d2d2d]">Your Bag</h2>
              <p className="text-sm text-gray-500 mt-1">
                Items in your bag not reserved- check out now to make them yours.
              </p>
              <div className="mt-6 space-y-6">
                {items.length === 0 ? (
                  <p className="text-gray-500 py-8 text-center">
                    Your bag is empty.{' '}
                    <Link to="/#new-drops" className="text-[#2563eb] underline">Shop New Drops</Link>
                  </p>
                ) : (
                  items.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-3 sm:gap-4 pb-4 sm:pb-6 border-b border-gray-100 last:border-0 last:pb-0"
                    >
                      <div className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-lg bg-gray-100 overflow-hidden">
                        <img
                          src={item.image || 'https://placehold.co/200?text=No+Image'}
                          alt={item.title}
                          className="w-full h-full object-cover"
                          onError={(e) => { e.target.src = 'https://placehold.co/200?text=No+Image' }}
                        />
                      </div>
                      <div className="flex-1 min-w-0 flex flex-col">
                        <h3 className="font-bold text-[#2d2d2d] text-sm">{item.title}</h3>
                        <p className="text-sm text-[#2d2d2d]">Men&apos;s Road Running Shoes</p>
                        <p className="text-sm text-[#2d2d2d]">Enamel Blue / University White</p>
                        <div className="mt-2 flex flex-wrap items-center gap-2 sm:gap-4">
                          <select
                            value={sizeByItem[item.id] ?? '10'}
                            onChange={(e) => setSizeByItem((s) => ({ ...s, [item.id]: e.target.value }))}
                            className="text-sm text-[#2d2d2d] border border-gray-200 rounded px-2 py-1 bg-white"
                          >
                            {[8, 9, 10, 11, 12].map((n) => (
                              <option key={n} value={n}>Size {n}</option>
                            ))}
                          </select>
                          <select
                            value={item.quantity}
                            onChange={(e) =>
                              dispatch(updateQuantity({ id: item.id, quantity: Number(e.target.value) }))
                            }
                            className="text-sm text-[#2d2d2d] border border-gray-200 rounded px-2 py-1 bg-white"
                          >
                            {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                              <option key={n} value={n}>Quantity {n}</option>
                            ))}
                          </select>
                        </div>
                        <div className="mt-auto pt-2 flex items-center gap-3">
                          <button type="button" className="p-1.5 text-gray-400 hover:text-gray-600" aria-label="Wishlist">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                          </button>
                          <button
                            type="button"
                            onClick={() => dispatch(removeFromCart(item.id))}
                            className="p-1.5 text-gray-400 hover:text-red-600"
                            aria-label="Remove"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </div>
                      <div className="shrink-0 text-right">
                        <p className="font-bold text-[#2563eb]">${Number(item.price).toFixed(2)}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Right: Order Summary */}
          <div className="lg:col-span-2 order-1 lg:order-2">
            <div className="bg-white rounded-xl sm:rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6 lg:sticky lg:top-4">
              <h2 className="text-xl font-bold text-[#2d2d2d]">Order Summary</h2>
              <div className="mt-6 space-y-3 text-sm">
                <div className="flex justify-between text-[#2d2d2d]">
                  <span>{itemCount} ITEM{itemCount !== 1 ? 'S' : ''}</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[#2d2d2d]">
                  <span>Delivery</span>
                  <span>${DELIVERY.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[#2d2d2d]">
                  <span>Sales Tax</span>
                  <span>-</span>
                </div>
                <div className="flex justify-between font-bold text-[#2d2d2d] pt-3 border-t border-gray-200">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
              <button
                type="button"
                disabled={items.length === 0}
                className="w-full mt-6 rounded-xl bg-[#2d2d2d] text-white font-semibold py-3.5 disabled:opacity-50 disabled:cursor-not-allowed touch-manipulation"
              >
                CHECKOUT
              </button>
              <button type="button" className="w-full mt-3 text-sm text-gray-500 hover:underline">
                Use a promo code
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* You may also like */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="flex items-center justify-between gap-2 mb-4 sm:mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-[#2d2d2d]">You may also like</h2>
          <div className="flex gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollCarousel(-1)}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#2d2d2d] text-white flex items-center justify-center hover:bg-[#1a1a1a] touch-manipulation"
              aria-label="Previous"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => scrollCarousel(1)}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#2d2d2d] text-white flex items-center justify-center hover:bg-[#1a1a1a] touch-manipulation"
              aria-label="Next"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
        <div ref={carouselRef} className="flex gap-4 sm:gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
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
                <span className="mt-auto rounded-lg bg-[#2d2d2d] text-white text-center text-sm font-medium py-2 block">
                  VIEW PRODUCT - ${Number(p.price).toFixed(0)}
                </span>
              </div>
            </Link>
          ))}
        </div>
        <div className="flex justify-center gap-2 mt-4">
          {[0, 1, 2].map((i) => (
            <span key={i} className={`w-8 h-1 rounded-full ${i === 0 ? 'bg-[#2563eb]' : 'bg-gray-300'}`} />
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
                className="rounded-xl bg-white/20 placeholder:text-white/80 text-white px-4 py-2.5 w-full sm:min-w-[220px] border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50"
              />
              <button type="submit" className="rounded-xl bg-[#2d2d2d] text-white font-semibold px-5 py-2.5 uppercase text-sm w-full sm:w-auto touch-manipulation">
                Submit
              </button>
            </form>
          </div>
          <div className="text-white font-bold text-2xl sm:text-3xl tracking-tight flex items-center shrink-0">
            K<span className="relative inline-block">i<span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#f97316]" /></span>CKS
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
