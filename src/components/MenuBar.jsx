import { useState } from 'react'
import marketingNovaLogo from '../assets/marketing-nova-logo-transparent.png'

const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

function MenuBar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <a href="#home" className="flex h-16 shrink-0 items-center transition-opacity duration-200 hover:opacity-80" aria-label="Marketing Nova home">
          <img
            src={marketingNovaLogo}
            alt="Marketing Nova - Digital Marketing Agency"
            className="h-11 w-[128px] object-contain object-left sm:h-14 sm:w-[180px]"
          />
        </a>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-800 md:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setIsOpen((open) => !open)}
        >
          <span className="relative h-5 w-5">
            <span className={`absolute left-0 top-1 h-0.5 w-5 bg-current transition ${isOpen ? 'translate-y-[6px] rotate-45' : ''}`} />
            <span className={`absolute left-0 top-[9px] h-0.5 w-5 bg-current transition ${isOpen ? 'opacity-0' : ''}`} />
            <span className={`absolute left-0 top-[17px] h-0.5 w-5 bg-current transition ${isOpen ? '-translate-y-[6px] -rotate-45' : ''}`} />
          </span>
        </button>

        <div className="hidden items-center gap-7 md:flex">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="nav-link text-sm font-semibold text-slate-600"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="cta-button rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20"
          >
            Get started
          </a>
        </div>
      </nav>

      {isOpen && (
        <div id="mobile-menu" className="border-t border-slate-200 bg-white px-5 py-4 md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-1">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}

export default MenuBar
