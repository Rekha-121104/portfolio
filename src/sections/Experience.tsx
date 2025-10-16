import React from 'react'

type Item = {
  period: string
  title: string
  org: string
  description: string
}

const items: Item[] = [
  { period: 'Jul 2025 - Aug 2025', title: 'Intern', org: 'pantech solutions pvt ltd', description: 'Worked on frontend features and bug fixes using HTML,CSS,JavaScript and Tailwind.' },
  { period: '2022 - 2026', title: 'B.E. Computer Science', org: 'C. Abdul Hakeem College of Engineering And Technology', description: 'CGPA: 8.49 (Till 6th Sem).' },
]

export function Experience() {
  return (
    <section id="experience" className="mt-20 scroll-mt-24 animate-fadeIn">
      <div className="glass px-6 sm:px-10 py-12">
        <h2 className="text-3xl font-semibold">Education</h2>
        <ol className="mt-6 relative border-l border-white/10 pl-6">
          {items.map((it) => (
            <li key={it.title+it.period} className="mb-8">
              <div className="absolute -left-2 mt-1 h-4 w-4 rounded-full bg-lavender border border-white/30" aria-hidden="true" />
              <div className="text-sm text-slate-400">{it.period}</div>
              <div className="text-slate-100 font-semibold">{it.title} • <span className="text-slate-300">{it.org}</span></div>
              <p className="text-slate-300 mt-1">{it.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}



