const categories = [
  { name: 'LIFESTYLE SHOES', image: 'https://i.imgur.com/sC0ztOB.jpeg' },
  { name: 'BASKETBALL SHOES', image: 'https://i.imgur.com/hKcMNJs.jpeg' },
]

export default function Categories() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="flex items-center justify-between mb-6 sm:mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#2d2d2d] tracking-tight">
          CATEGORIES
        </h2>
        <div className="flex gap-2">
          <button type="button" className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#e8e8e8] flex items-center justify-center text-[#2d2d2d] hover:bg-gray-300 touch-manipulation" aria-label="Previous">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button type="button" className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#e8e8e8] flex items-center justify-center text-[#2d2d2d] hover:bg-gray-300 touch-manipulation" aria-label="Next">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
      <div className="flex gap-4 sm:gap-6 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
        {categories.map((cat) => (
          <div
            key={cat.name}
            className="shrink-0 w-[260px] sm:w-[320px] rounded-xl sm:rounded-2xl bg-[#2d2d2d] overflow-hidden flex flex-col"
          >
            <div className="relative aspect-[4/3] bg-white rounded-xl m-3 overflow-hidden">
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 right-3 w-10 h-10 rounded-lg bg-[#2d2d2d] flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
            </div>
            <p className="text-white font-semibold text-sm uppercase px-4 pb-4 tracking-wide">
              {cat.name}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
