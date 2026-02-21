import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectCartCount } from '../../store/slices/cartSlice'

function FlameIcon() {
  return (
    <svg className="w-4 h-4 text-[#f97316]" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 23c2.5-2.5 8-6.5 8-13 0-4.5-2.5-7-5-8 0 2.5-.5 4.5-1.5 6-.5.8-1.5 1.5-2 2.5 0-1.5-.5-2.5-1-3.5C9 4.5 8 2 5 1c0 2-.5 4.5-.5 6.5C4 10 3 12 2 14c-.5 1.5-1 4 1 6s6 3 9 3z" />
    </svg>
  )
}

function ChevronDown() {
  return (
    <svg className="w-4 h-4 text-[#2d2d2d]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  )
}

export default function Header() {
  const cartCount = useSelector(selectCartCount)

  return (
    <header className="bg-[#e8e8e8] pt-3 pb-3 px-3 sm:pt-4 sm:pb-4 sm:px-4">
      <div className="max-w-5xl mx-auto">
        <nav className="relative bg-white rounded-xl sm:rounded-2xl shadow-sm border border-gray-100 px-3 py-2.5 sm:px-6 sm:py-3.5 flex items-center justify-between gap-2 min-h-[52px]">
          {/* Left: New Drops, Men, Women - scroll on mobile */}
          <div className="flex items-center gap-2 sm:gap-6 text-[#2d2d2d] font-medium text-xs sm:text-sm overflow-x-auto shrink min-w-0 scrollbar-hide">
            <Link to="/#new-drops" className="flex items-center gap-1 sm:gap-1.5 hover:opacity-80 whitespace-nowrap">
              <span>New Drops</span>
              <FlameIcon />
            </Link>
            <a href="#men" className="flex items-center gap-1 sm:gap-1.5 hover:opacity-80 whitespace-nowrap">
              <span>Men</span>
              <ChevronDown />
            </a>
            <a href="#women" className="flex items-center gap-1 sm:gap-1.5 hover:opacity-80 whitespace-nowrap">
              <span>Women</span>
              <ChevronDown />
            </a>
            <Link to="/categories" className="flex items-center gap-1 sm:gap-1.5 hover:opacity-80 whitespace-nowrap hidden md:flex">
              <span>Categories</span>
              <ChevronDown />
            </Link>
          </div>

          {/* Center: KICKS logo - smaller on mobile */}
          <Link to="/" className="absolute left-1/2 -translate-x-1/2 flex items-center text-lg sm:text-xl font-bold text-[#2d2d2d] tracking-tight shrink-0">
            <span>K</span>
            <span className="relative inline-flex items-center justify-center w-4 sm:w-5 mx-0.5">
              <span className="absolute inset-0 flex items-center justify-center">
                <svg viewBox="0 0 12 24" className="w-2 sm:w-2.5 h-5 sm:h-6 text-[#2d2d2d]" fill="currentColor" aria-hidden>
                  <path d="M6 0v24H4V0h2z" />
                </svg>
              </span>
              <span className="invisible">I</span>
            </span>
            <span>CKS</span>
          </Link>

          {/* Right: Search, Profile, Cart */}
          <div className="flex items-center gap-1 sm:gap-4 shrink-0">
            <button type="button" className="p-2 text-[#2d2d2d] hover:opacity-70 touch-manipulation" aria-label="Search">
              <svg className="w-5 h-5 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
            <button type="button" className="p-2 text-[#2d2d2d] hover:opacity-70" aria-label="Profile">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </button>
            <Link to="/cart" className="relative p-2 text-[#2d2d2d] hover:opacity-70" aria-label="Cart">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span className="absolute -top-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#f97316] text-xs font-bold text-white">
                {cartCount}
              </span>
            </Link>
          </div>
        </nav>
      </div>
    </header>
  )
}
