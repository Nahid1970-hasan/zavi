const reviews = [
  { title: 'Good Quality', stars: 5, avatar: 'https://i.pravatar.cc/80?img=1', images: ['https://i.imgur.com/mcW42Gi.jpeg'] },
  { title: 'Great Fit', stars: 5, avatar: 'https://i.pravatar.cc/80?img=2', images: ['https://i.imgur.com/hKcMNJs.jpeg', 'https://i.imgur.com/sC0ztOB.jpeg'] },
  { title: 'Fast Delivery', stars: 5, avatar: 'https://i.pravatar.cc/80?img=3', images: ['https://i.imgur.com/npLfCGq.jpeg'] },
]

export default function Reviews() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="flex items-center justify-between mb-6 sm:mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#2d2d2d] tracking-tight">
          REVIEWS
        </h2>
        <a
          href="#reviews"
          className="rounded-lg bg-[#2563eb] text-white font-semibold text-sm px-4 py-2 touch-manipulation"
        >
          VIEW ALL
        </a>
      </div>
      <div className="flex gap-4 sm:gap-6 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0 snap-x snap-mandatory">
        {reviews.map((r, i) => (
          <article
            key={i}
            className="shrink-0 w-[260px] sm:w-[280px] rounded-xl sm:rounded-2xl bg-white border border-gray-200 shadow-sm p-4 snap-start"
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="font-semibold text-[#2d2d2d]">{r.title}</span>
              <div className="flex text-amber-500">
                {Array.from({ length: r.stars }).map((_, j) => (
                  <span key={j}>★</span>
                ))}
              </div>
              <img src={r.avatar} alt="" className="w-8 h-8 rounded-full object-cover ml-auto" />
            </div>
            <div className="flex gap-2 flex-wrap">
              {r.images.map((img, j) => (
                <div key={j} className="w-20 h-20 rounded-xl overflow-hidden bg-gray-100">
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
