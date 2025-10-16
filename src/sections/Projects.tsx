import React, { useState } from 'react'
import { Modal } from '../components/Modal'

type Project = {
  title: string
  description: string
  tech: string[]
  link?: string
  repo?: string
  image?: string
  featured?: boolean
}

const projects: Project[] = [
  {
    title: 'Income and Expenses Tracker',
    description: 'Personal finance tracker with CRUD using localStorage, real-time balance updates, and filters.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://incomeandexpensetrackerapp.netlify.app/',
    repo: 'https://github.com/Rekha-121104/Income-and-Expense-Tracker-App.git',
    image: './pic/income&expense-app.jpg',
    featured: true,
  },
  {
    title: 'Coaching Platform App',
    description: 'Responsive landing page for a coaching platform, built with modern UI principles for user engagement.',
    tech: ['HTML', 'Tailwind CSS'],
    link: 'https://coachingplatform.netlify.app/',
    repo: 'https://github.com/Rekha-121104/courseApp.git', 
    image: './pic/courseapp1.jpg',
  },
  {
    title: 'Travel Agency App',
    description: 'Responsive travel agency landing page to attract and retain users; hosted on Netlify.',
    tech: ['HTML', 'CSS'],
    link: 'https://travelagencysapp.netlify.app/',
    repo: 'https://github.com/Rekha-121104/Travel-Agency.git',
    image: './pic/travelapp1.jpg',
    featured: true,
  },
  {
    title: 'Memory Flip Game',
    description: 'Interactive memory card game with animations, shuffle logic, and mobile-friendly UI.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://gameapp-project.netlify.app/',
    repo: 'https://github.com/Rekha-121104/gameApp.git',
    image: './pic/memorygame1.png',
    featured: true,
  },
  {
    title: 'Add to Cart',
    description: 'interactive page the product is add to cart and view the cart items and remove the items from the cart.',
    tech: ['HTML', 'CSS', 'JavaScript', 'React'],
    link: 'https://add-to-cart-applica.netlify.app/',
    repo: 'https://github.com/Rekha-121104/Add-to-Cart.git',
    image: './pic/add-to-cart1.jpg',
    featured: true,
  },
  {
    title: 'Notes App',
    description: 'interactive page the notes is add and view the notes and delete the notes and edit the notes',
    tech: ['HTML', 'CSS', 'JavaScript', 'React'],
    link: 'https://note-appli.netlify.app/',
    repo: 'https://github.com/Rekha-121104/Note-App.git',
    image: './pic/note App1.jpg',
    featured: true,
  },
]

export function Projects() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  return (
    <section id="projects" className="mt-20 scroll-mt-24">
      <div className="glass px-6 sm:px-10 py-12">
        <h2 className="text-3xl font-semibold">Projects</h2>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, idx) => (
            <article key={p.title} className="group relative rounded-2xl bg-white/5 hover:bg-white/10 transition-colors overflow-hidden border border-white/10 hover:border-lavender/30">
              {p.featured && (
                <div className="absolute m-3 inline-flex items-center gap-2 rounded-full bg-lavender/20 px-3 py-1 text-xs text-lavender">
                  <span className="h-2 w-2 rounded-full bg-lavender animate-pulse" />
                  Featured
                </div>
              )}
              <div className="aspect-video w-full bg-white/5">
                {p.image ? (
                  <img src={p.image} alt={p.title} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" loading="lazy" />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-lavender/20 to-lavenderLight/20 flex items-center justify-center text-slate-200">
                    {p.title}
                  </div>
                )}
              </div>
              <div className="p-5">
                <h3 className="text-xl font-semibold flex items-center gap-2">
                  {p.title}
                </h3>
              <p className="mt-2 text-slate-300">{p.description}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {p.tech.map(t => (
                    <span key={t} className="rounded-full bg-lavender/10 px-3 py-1 text-xs text-lavenderLight">{t}</span>
                ))}
              </div>
                <div className="mt-4 flex gap-3">
                {p.link && (
                    <a href={p.link} className="inline-flex items-center gap-2 rounded-md bg-lavender hover:bg-lavenderLight text-slate-900 font-medium px-3 py-2">Live
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4"><path d="M5.25 4.5h4.5a.75.75 0 0 1 0 1.5H6.31l5.72 5.72a.75.75 0 1 1-1.06 1.06L5.25 7.06v3.44a.75.75 0 0 1-1.5 0v-4.5A1.5 1.5 0 0 1 5.25 4.5Z"/><path d="M18.75 19.5h-4.5a.75.75 0 0 1 0-1.5h3.44l-5.72-5.72a.75.75 0 1 1 1.06-1.06l5.72 5.72V12a.75.75 0 0 1 1.5 0v4.5a1.5 1.5 0 0 1-1.5 1.5Z"/></svg>
                    </a>
                )}
                {p.repo && (
                    <a href={p.repo} className="inline-flex items-center gap-2 rounded-md bg-white/10 hover:bg-lavender/20 text-slate-100 font-medium px-3 py-2">Code
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4"><path d="M9.53 16.28a.75.75 0 0 1-1.06 0l-4.25-4.25a.75.75 0 0 1 0-1.06l4.25-4.25a.75.75 0 1 1 1.06 1.06L6.06 11l3.47 3.47a.75.75 0 0 1 0 1.06Zm4.94 0a.75.75 0 0 0 1.06 0l4.25-4.25a.75.75 0 0 0 0-1.06L15.53 6.72a.75.75 0 1 0-1.06 1.06L17.94 11l-3.47 3.47a.75.75 0 0 0 0 1.06Z"/></svg>
                    </a>
                )}
                  <button onClick={() => setOpenIndex(idx)} className="inline-flex items-center gap-2 rounded-md bg-white/10 hover:bg-lavender/20 text-slate-100 font-medium px-3 py-2" aria-haspopup="dialog" aria-controls={`proj-${idx}-modal`}>
                    Details
                  </button>
              </div>
              </div>
              <Modal open={openIndex === idx} title={p.title} onClose={() => setOpenIndex(null)}>
                <div id={`proj-${idx}-modal`}>
                  {p.image && (
                    <img src={p.image} alt={p.title} className="rounded-xl object-cover w-full aspect-video" />
                  )}
                  <p className="mt-4 text-slate-300">{p.description}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.tech.map(t => (
                      <span key={t} className="rounded-full bg-lavender/10 px-3 py-1 text-xs text-lavenderLight">{t}</span>
                    ))}
                  </div>
                </div>
              </Modal>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

