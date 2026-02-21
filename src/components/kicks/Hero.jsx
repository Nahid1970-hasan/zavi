import { useGetProductsQuery } from '../../store/api/productsApi'
import ProductImage from './ProductImage'
import LoadingSpinner from '../LoadingSpinner'

export default function Hero() {
  const { data: products, isLoading, error } = useGetProductsQuery()
  const list = Array.isArray(products) ? products : []
  const mainProduct = list[0]
  const thumb1 = list[1]
  const thumb2 = list[2]

  if (isLoading) return <LoadingSpinner />
  if (error) {
    return (
      <section className="max-w-7xl mx-auto px-6 py-10 flex flex-col items-center">
        <h2 className="text-4xl md:text-5xl font-bold text-[#2d2d2d] mb-8 tracking-tight text-center">
          <span>DO IT </span>
          <span className="text-[#2563eb]">RIGHT</span>
        </h2>
        <p className="text-red-600">Failed to load products.</p>
      </section>
    )
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10 flex flex-col items-center">
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2d2d2d] mb-6 sm:mb-8 tracking-tight text-center px-2">
        <span>DO IT </span>
        <span className="text-[#2563eb]">RIGHT</span>
      </h2>
      <div className="relative w-full max-w-5xl rounded-xl sm:rounded-2xl overflow-hidden bg-[#c4a35a]/30 min-h-[320px] sm:min-h-[380px] flex flex-col md:flex-row">
        <span className="absolute left-2 top-1/2 -translate-y-1/2 -rotate-90 origin-center text-[10px] sm:text-xs font-medium text-[#2d2d2d] tracking-widest whitespace-nowrap z-10 hidden md:block">
          SHOP NEW ARRIVALS
        </span>
        <div className="flex-1 flex items-center justify-center p-4 sm:p-8 md:pl-16 min-w-0 order-1">
          {mainProduct ? (
            <ProductImage
              product={mainProduct}
              className="max-h-[200px] sm:max-h-[280px] w-full max-w-md object-contain"
            />
          ) : (
            <div className="w-full max-w-sm aspect-square bg-white/20 rounded-xl" />
          )}
        </div>
        <div className="w-full md:w-72 shrink-0 p-4 sm:p-6 flex flex-col justify-center order-2 md:order-2 bg-black/20 md:bg-transparent">
          {mainProduct ? (
            <>
              <h3 className="text-lg sm:text-2xl font-bold text-white drop-shadow-md mb-1 line-clamp-1">
                {mainProduct.title}
              </h3>
              <p className="text-xs sm:text-sm text-white/95 drop-shadow mb-3 sm:mb-4 max-w-full md:max-w-[200px] line-clamp-2">
                {mainProduct.description}
              </p>
            </>
          ) : (
            <>
              <h3 className="text-lg sm:text-2xl font-bold text-white drop-shadow-md mb-1">Featured</h3>
              <p className="text-xs sm:text-sm text-white/95 drop-shadow mb-3 sm:mb-4 max-w-full md:max-w-[200px]">
                Check out our new arrivals.
              </p>
            </>
          )}
          <a
            href="#new-drops"
            className="inline-flex items-center justify-center rounded-xl bg-[#2563eb] text-white font-semibold py-2.5 px-5 text-sm w-fit touch-manipulation"
          >
            SHOP NOW
          </a>
        </div>
        <div className="w-full md:w-28 shrink-0 flex flex-row md:flex-col gap-2 sm:gap-3 p-3 sm:p-4 justify-center order-3">
          <div className="rounded-xl overflow-hidden bg-white/20 aspect-square w-20 h-20 sm:w-24 sm:h-24 md:w-full md:h-auto md:aspect-square mx-auto md:mx-0">
            {thumb1 ? (
              <ProductImage product={thumb1} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-gray-300/50" />
            )}
          </div>
          <div className="rounded-xl overflow-hidden bg-white/20 aspect-square w-20 h-20 sm:w-24 sm:h-24 md:w-full md:h-auto md:aspect-square mx-auto md:mx-0">
            {thumb2 ? (
              <ProductImage product={thumb2} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-gray-300/50" />
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
