import { Link } from 'react-router-dom'
import { useGetCategoriesQuery, useGetProductsQuery } from '../store/api/productsApi'
import Header from '../components/kicks/Header'
import Footer from '../components/kicks/Footer'
import ProductImage from '../components/kicks/ProductImage'
import LoadingSpinner from '../components/LoadingSpinner'

const CATEGORIES_API = 'https://api.escuelajs.co/api/v1/categories'


export default function LoadingPage() {
  const { data: categories, isLoading: categoriesLoading } = useGetCategoriesQuery()
  const { data: products, isLoading: productsLoading } = useGetProductsQuery()

  const isLoading = categoriesLoading || productsLoading

  const categoriesList = Array.isArray(categories) ? categories : []
  const productsList = Array.isArray(products) ? products : []

  const productsByCategory = categoriesList.reduce((acc, cat) => {
    acc[cat.id] = productsList.filter((p) => p.category?.id === cat.id)
    return acc
  }, {})

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#f8f8f8]">
        <Header />
        <LoadingSpinner />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#f8f8f8]">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#2d2d2d] mb-2">Shop by category</h1>
        <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8">
          Categories from <strong>GET {CATEGORIES_API}</strong> — {categoriesList.length} categories.
        </p>

        {categoriesList.map((category) => {
          const categoryProducts = productsByCategory[category.id] || []
          return (
            <section key={category.id} className="mb-8 sm:mb-12">
              {/* Category card: id, name, slug, image */}
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-4 sm:mb-6 p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-white border border-gray-200 shadow-sm">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg sm:rounded-xl overflow-hidden bg-gray-100 shrink-0">
                  <img
                    src={category.image || 'https://placehold.co/600x400'}
                    alt={category.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = 'https://placehold.co/600x400'
                    }}
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-gray-500 font-mono">id: {category.id}</p>
                  <h2 className="text-lg sm:text-xl font-bold text-[#2d2d2d]">{category.name}</h2>
                  <p className="text-xs sm:text-sm text-gray-500">slug: {category.slug ?? '—'}</p>
                  <p className="text-sm text-gray-500 mt-1">
                    {categoryProducts.length} product{categoryProducts.length !== 1 ? 's' : ''}
                  </p>
                </div>
              </div>

              {categoryProducts.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
                  {categoryProducts.map((product) => (
                    <Link
                      key={product.id}
                      to={`/product/${product.id}`}
                      className="rounded-xl sm:rounded-2xl bg-white border border-gray-200 shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-shadow touch-manipulation"
                    >
                      <div className="relative aspect-square bg-gray-50">
                        <ProductImage
                          product={product}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-2 sm:p-3 flex flex-col flex-1 min-w-0">
                        <h3 className="text-xs sm:text-sm font-semibold text-[#2d2d2d] line-clamp-2 mb-1">
                          {product.title}
                        </h3>
                        <p className="text-[#2563eb] font-semibold text-sm">
                          ${Number(product.price).toFixed(2)}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-500 py-4">No products in this category.</p>
              )}
            </section>
          )
        })}

        {categoriesList.length === 0 && (
          <p className="text-center text-gray-500 py-12">No categories found.</p>
        )}
      </main>
      <Footer />
    </div>
  )
}
