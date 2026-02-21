const categories = ['Runners', 'Sneakers', 'Basketball', 'Outdoor', 'Golf', 'Hiking']
const company = ['About', 'Contact', 'Blogs']

const socialIcons = {
  facebook: (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  ),
  twitter: (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  instagram: (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm0 2.5h-.63c-2.43 0-2.784.013-3.808.049-1.064.049-1.791.218-2.427.465a4.902 4.902 0 00-1.153 1.772 4.902 4.902 0 00-.465 2.427c-.048 1.067-.06 1.407-.06 4.123v.08c0 2.644.012 2.987.06 4.043.049 1.064.218 1.791.465 2.427a4.902 4.902 0 001.153 1.772 4.902 4.902 0 001.772 1.153c.636.247 1.363.416 2.427.465 1.067.048 1.407.06 4.123.06h.08c2.643 0 2.987-.012 4.043-.06 1.064-.049 1.791-.218 2.427-.465a4.902 4.902 0 001.772-1.153 4.902 4.902 0 001.153-1.772c.247-.636.416-1.363.465-2.427.048-1.067.06-1.407.06-4.123v-.08c0-2.644-.012-2.987-.06-4.043-.049-1.064-.218-1.791-.465-2.427a4.902 4.902 0 00-1.153-1.772 4.902 4.902 0 00-1.772-1.153c-.636-.247-1.363-.416-2.427-.465-1.024-.047-1.379-.06-3.808-.06zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 8.468a3.333 3.333 0 110-6.666 3.333 3.333 0 010 6.666zm5.338-9.87a1.2 1.2 0 110-2.4 1.2 1.2 0 010 2.4z" clipRule="evenodd" />
    </svg>
  ),
  tiktok: (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1.05-.08 6.33 6.33 0 00-6.33 6.33 6.33 6.33 0 0010.88 4.41 6.33 6.33 0 00.68-9.31v-.01h.01V2.05h3.41v.28a4.83 4.83 0 003.77 4.26v3.36h-.01z" />
    </svg>
  ),
  youtube: (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  ),
}

const socialLinks = [
  { name: 'Facebook', href: 'https://facebook.com', icon: socialIcons.facebook },
  { name: 'Twitter', href: 'https://twitter.com', icon: socialIcons.twitter },
  { name: 'Instagram', href: 'https://instagram.com', icon: socialIcons.instagram },
  { name: 'TikTok', href: 'https://tiktok.com', icon: socialIcons.tiktok },
  { name: 'YouTube', href: 'https://youtube.com', icon: socialIcons.youtube },
]

export default function Footer() {
  return (
    <footer className="bg-[#1e1e1e] text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-16 relative">
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 mb-12 sm:mb-20">
          <div>
            <h3 className="text-[#d4a574] font-semibold mb-3">About us</h3>
            <p className="text-sm leading-relaxed max-w-xs">
              We are the biggest hyperstore in the universe. We got you all cover with our exclusive collections and latest drops.
            </p>
          </div>
          <div>
            <h3 className="text-[#d4a574] font-semibold mb-3">Categories</h3>
            <ul className="space-y-2 text-sm">
              {categories.map((c) => (
                <li key={c}>
                  <a href="#" className="hover:text-white">{c}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-[#d4a574] font-semibold mb-3">Company</h3>
            <ul className="space-y-2 text-sm">
              {company.map((c) => (
                <li key={c}>
                  <a href="#" className="hover:text-white">{c}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-[#d4a574] font-semibold mb-3">Follow us</h3>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map(({ name, href, icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 hover:text-white text-gray-400 transition-colors"
                  aria-label={name}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="flex justify-center overflow-hidden">
          <span className="text-5xl sm:text-6xl md:text-8xl font-bold text-white tracking-tighter">KICKS</span>
        </div>
        <p className="text-center text-xs sm:text-sm text-gray-500 mt-6 sm:mt-8">© All rights reserved</p>
      </div>
    </footer>
  )
}
