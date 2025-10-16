import React from 'react'

export function Footer() {
  return (
    <footer className="py-10 text-center text-slate-400">
      <div className="flex items-center justify-center gap-4">
        <a href="/Rekha_M_Resume.pdf" className="rounded-md bg-white/10 hover:bg-lavender/20 px-4 py-2" download>Download Resume</a>
        <a href="https://github.com/your-username" target="_blank" rel="noreferrer" className="hover:text-lavender">GitHub</a>
        <a href="https://www.linkedin.com/in/your-username" target="_blank" rel="noreferrer" className="hover:text-lavender">LinkedIn</a>
      </div>
      <div className="mt-4">© {new Date().getFullYear()} REKHA M. All rights reserved.</div>
    </footer>
  )
}



