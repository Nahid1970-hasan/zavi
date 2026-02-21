import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { useGetProductsQuery } from '../../store/api/productsApi'
import { addToCart } from '../../store/slices/cartSlice'
import ProductImage from './ProductImage'
import LoadingSpinner from '../LoadingSpinner'

const ROW_COUNT = 5

export default function NewDrops({ filterParams }) {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [showAll, setShowAll] = useState(false)
  const { data: products, isLoading, error } = useGetProductsQuery(
    filterParams && Object.keys(filterParams).length ? filterParams : undefined
  )

  if (isLoading) return <LoadingSpinner />
  if (error) {
    return (
      <section className="max-w-7xl mx-auto px-6 py-12">
        <p className="text-red-600">Failed to load products.</p>
      </section>
    )
  }

  const list = Array.isArray(products) ? products : []
  const displayList = showAll ? list : list.slice(0, ROW_COUNT)

  return (
    <section id="new-drops" className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 sm:mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#2d2d2d] tracking-tight">
          DON&apos;T MISS OUT NEW DROPS
        </h2>
        {list.length > ROW_COUNT && (
          <button
            type="button"
            onClick={() => setShowAll(!showAll)}
            className="rounded-lg bg-[#2563eb] text-white font-semibold text-sm px-4 py-2 hover:bg-[#1d4ed8] touch-manipulation w-fit"
          >
            {showAll ? 'SHOW LESS' : 'VIEW ALL'}
          </button>
        )}
      </div>
      <div
        className={
          showAll
            ? 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-6'
            : 'flex gap-4 sm:gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0'
        }
      >
        {displayList.map((product) => (
          <article
            key={product.id}
            className={
              showAll
                ? 'rounded-xl sm:rounded-2xl bg-white border border-gray-200 shadow-sm overflow-hidden flex flex-col'
                : 'snap-start shrink-0 w-[220px] sm:w-[260px] rounded-xl sm:rounded-2xl bg-white border border-gray-200 shadow-sm overflow-hidden flex flex-col'
            }
          >
            <Link
              to={`/product/${product.id}`}
              className="block flex flex-col flex-1 cursor-pointer"
            >
              <div className="relative aspect-square bg-gray-50 overflow-hidden">
                <span className="absolute top-3 left-3 rounded-md bg-[#2563eb] text-white text-xs font-bold px-2 py-1 z-10">
                  NEW
                </span>
                <ProductImage
                  product={product}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-3 sm:p-4 flex flex-col flex-1">
                <h3 className="text-sm font-semibold text-[#2d2d2d] leading-tight line-clamp-2 mb-2 hover:underline">
                  {product.title}
                </h3>
                <p className="text-[#2d2d2d] font-semibold mb-3">
                  ${Number(product.price).toFixed(2)}
                </p>
              </div>
            </Link>
            <div className="p-3 sm:p-4 pt-0">
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  dispatch(
                    addToCart({
                      id: product.id,
                      title: product.title,
                      price: product.price,
                      image: product.images?.[0],
                    })
                  )
                  navigate('/cart')
                }}
                className="w-full rounded-xl bg-[#2d2d2d] text-white flex items-center justify-center gap-2 py-2.5 text-sm font-medium hover:bg-[#1a1a1a]"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                Add to Cart
              </button>
            </div>
          </article>
        ))}
      </div>
      {list.length === 0 && (
        <p className="text-center text-gray-500 py-8">No products found.</p>
      )}
    </section>
  )
}
