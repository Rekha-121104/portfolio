import React, { useState } from 'react'

const sections = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)

  const handleNavClick = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setOpen(false)
    }
  }

  return (
    <header className="sticky top-0 z-50">
      <div className="container mx-auto container-max px-4 sm:px-6 py-4">
        <div className="glass flex items-center justify-between px-4 py-3">
          <div className="font-semibold tracking-wide">REKHA M</div>
          <button
            className="sm:hidden inline-flex items-center justify-center rounded-md px-3 py-2 text-slate-200 hover:bg-lavender/20"
            aria-label="Toggle navigation"
            onClick={() => setOpen(v => !v)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </button>
          <nav className="hidden sm:flex gap-1">
            {sections.map(s => (
              <button key={s.id} onClick={() => handleNavClick(s.id)} className="px-3 py-2 rounded-md hover:bg-lavender/20 text-slate-200">
                {s.label}
              </button>
            ))}
          </nav>
        </div>
        {open && (
          <div className="sm:hidden mt-2 glass px-2 py-2">
            {sections.map(s => (
              <button key={s.id} onClick={() => handleNavClick(s.id)} className="block w-full text-left px-3 py-2 rounded-md hover:bg-lavender/20 text-slate-200">
                {s.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  )
}

