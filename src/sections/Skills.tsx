import React from 'react'

const professionalSkills = [
  'Communication', 'Problem Solving', 'Adaptability', 'Time Management'
]

const technicalSkills = [
   'Python', 'HTML5', 'CSS3', 'JavaScript', 'React', 'Tailwind CSS',
  'MySQL', 'GitHub', 'VS Code', 'Netlify'
]

export function Skills() {
  return (
    <section id="skills" className="mt-20 scroll-mt-24">
      <div className="glass px-6 sm:px-10 py-12">
        <h2 className="text-3xl font-semibold">Skills</h2>
        <h3 className="mt-4 text-sm uppercase tracking-wide text-slate-400">Professional</h3>
        <div className="mt-2 flex flex-wrap gap-3">
          {professionalSkills.map(s => (
            <span key={s} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-slate-200">
              <span className="h-2 w-2 rounded-full bg-lavender" /> {s}
            </span>
          ))}
        </div>
        <h3 className="mt-6 text-sm uppercase tracking-wide text-slate-400">Technical</h3>
        <div className="mt-2 flex flex-wrap gap-3">
          {technicalSkills.map(s => (
            <span key={s} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-slate-200">
              <span className="h-2 w-2 rounded-full bg-lavender" /> {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

