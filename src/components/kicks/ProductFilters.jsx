import { useState, useEffect } from 'react'

/**
 * Builds query params for GET https://api.escuelajs.co/api/v1/products
 * Supports: ?title=... and ?price=...
 */
export function buildProductsFilterParams({ gender, title, price }) {
  const params = {}
  if (gender === 'men') params.title = 'Men'
  if (gender === 'women') params.title = 'Women'
  if (title && String(title).trim()) params.title = String(title).trim()
  const priceNum =
    price !== '' && price != null && !Number.isNaN(Number(price))
      ? Number(price)
      : null
  if (priceNum != null) params.price = priceNum
  return params
}

export default function ProductFilters({
  gender,
  title,
  price,
  onGenderChange,
  onTitleChange,
  onPriceChange,
  onClear,
}) {
  const [localTitle, setLocalTitle] = useState(title ?? '')
  const [localPrice, setLocalPrice] = useState(
    price !== '' && price !== undefined && price !== null ? String(price) : ''
  )

  useEffect(() => {
    setLocalTitle(title ?? '')
    setLocalPrice(
      price !== '' && price !== undefined && price !== null ? String(price) : ''
    )
  }, [title, price])

  const handleTitleSubmit = (e) => {
    e?.preventDefault?.()
    onTitleChange(localTitle.trim())
  }

  const handlePriceSubmit = (e) => {
    e?.preventDefault?.()
    const num = localPrice.trim() === '' ? '' : Number(localPrice)
    onPriceChange(num)
  }

  const hasFilters =
    gender !== 'all' ||
    (title && title.length > 0) ||
    (price !== '' && price !== undefined)

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6 bg-[#e8e8e8]">
      <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
        <span className="text-sm font-semibold text-[#2d2d2d] w-full sm:w-auto">
          Filter (GET /products):
        </span>
        <div className="flex rounded-xl overflow-hidden border border-gray-200 bg-white shadow-sm w-full sm:w-auto">
          {['all', 'men', 'women'].map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => onGenderChange(g)}
              className={`flex-1 sm:flex-none px-3 sm:px-4 py-2.5 text-sm font-medium capitalize touch-manipulation ${
                gender === g
                  ? 'bg-[#2563eb] text-white'
                  : 'bg-white text-[#2d2d2d] hover:bg-gray-50'
              }`}
            >
              {g === 'all' ? 'All' : g === 'men' ? "Men's" : "Women's"}
            </button>
          ))}
        </div>
        <form onSubmit={handleTitleSubmit} className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <input
            type="text"
            placeholder="Filter by title (?title=...)"
            value={localTitle}
            onChange={(e) => setLocalTitle(e.target.value)}
            onBlur={handleTitleSubmit}
            className="rounded-lg border border-gray-200 px-3 py-2 text-sm w-full sm:w-48 focus:outline-none focus:ring-2 focus:ring-[#2563eb]/50"
          />
          <button
            type="submit"
            className="rounded-lg bg-[#2d2d2d] text-white text-sm px-3 py-2 touch-manipulation sm:shrink-0"
          >
            Search
          </button>
        </form>
        <form onSubmit={handlePriceSubmit} className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <input
            type="number"
            min="0"
            step="1"
            placeholder="Filter by price (?price=...)"
            value={localPrice}
            onChange={(e) => setLocalPrice(e.target.value)}
            onBlur={handlePriceSubmit}
            className="rounded-lg border border-gray-200 px-3 py-2 text-sm w-full sm:w-36 focus:outline-none focus:ring-2 focus:ring-[#2563eb]/50"
          />
          <button
            type="submit"
            className="rounded-lg bg-[#2d2d2d] text-white text-sm px-3 py-2 touch-manipulation sm:shrink-0"
          >
            Apply
          </button>
        </form>
        {hasFilters && (
          <button
            type="button"
            onClick={() => {
              setLocalTitle('')
              setLocalPrice('')
              onClear()
            }}
            className="text-sm text-[#2563eb] underline hover:no-underline touch-manipulation w-full sm:w-auto text-left sm:text-left"
          >
            Clear filters
          </button>
        )}
      </div>
    </section>
  )
}
