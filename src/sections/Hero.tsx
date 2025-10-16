import React from 'react'

export function Hero() {
  return (
    <section id="hero" className="pt-24 sm:pt-28">
      <div className="glass px-6 sm:px-10 py-16 sm:py-20">
        <div className="grid items-center gap-10 sm:grid-cols-2">
          <div className="text-center sm:text-left">
            <div className="inline-flex items-center gap-2 rounded-full bg-lavender/20 px-3 py-1 text-sm text-lavenderLight">
              <span className="h-2 w-2 rounded-full bg-lavender animate-pulse" />
              Available for work
            </div>
            <h1 className="mt-6 text-4xl sm:text-6xl font-bold tracking-tight">
              Hi, I’m <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-pink-300">REKHA M</span>
            </h1>
            <p className="mt-4 text-lg text-slate-300 max-w-2xl sm:mx-0 mx-auto">
              A Creative Full Stack Developer (MERN) who loves turning concepts into interactive,scalable, and visually appealing digital experiences.
            </p>
            <div className="mt-8 flex sm:justify-start justify-center gap-3">
              <a href="#projects" className="rounded-md bg-lavender hover:bg-lavenderLight text-slate-900 font-semibold px-5 py-3">View Projects</a>
              <a href="#contact" className="rounded-md bg-white/10 hover:bg-lavender/20 text-slate-100 font-semibold px-5 py-3">Contact Me</a>
            </div>
          </div>
          <div className="flex justify-center sm:justify-end">
            <div className="relative">
              <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-lavender/40 to-lavenderLight/30 blur-xl" aria-hidden="true" />
              <img
                src="./pic/rekhapic1.jpg"
                alt="Portrait of Rekha M"
                className="relative h-40 w-40 sm:h-56 sm:w-56 md:h-64 md:w-64 rounded-full object-cover ring-1 ring-white/20 shadow-glass"
                loading="eager"
              />
            </div>
          </div>
        </div>
        <div className="mt-8 flex sm:justify-start justify-center gap-3">
          <a href="./resume/Rekha(resume).pdf" className="inline-flex items-center gap-2 rounded-md bg-white/10 hover:bg-lavender/20 text-slate-100 font-medium px-4 py-2" download>
            Resume
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4"><path d="M12 3.75a.75.75 0 0 1 .75.75v8.19l2.47-2.47a.75.75 0 1 1 1.06 1.06l-3.75 3.75a.75.75 0 0 1-1.06 0L7.72 11.28a.75.75 0 0 1 1.06-1.06l2.47 2.47V4.5a.75.75 0 0 1 .75-.75Z"/><path d="M4.5 15.75a2.25 2.25 0 0 1 2.25-2.25h10.5a2.25 2.25 0 0 1 2.25 2.25v1.5A2.25 2.25 0 0 1 17.25 19.5H6.75A2.25 2.25 0 0 1 4.5 17.25v-1.5Z"/></svg>
          </a>
          <a href="https://github.com/Rekha-121104" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-md bg-white/10 hover:bg-lavender/20 text-slate-100 font-medium px-4 py-2">
            GitHub
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4"><path fillRule="evenodd" d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.85 9.71.5.1.68-.22.68-.49 0-.24-.01-.86-.01-1.69-2.78.62-3.37-1.21-3.37-1.21-.46-1.2-1.12-1.52-1.12-1.52-.92-.64.07-.63.07-.63 1.01.07 1.54 1.06 1.54 1.06.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.03 1.03-2.74-.1-.26-.45-1.32.1-2.75 0 0 .84-.27 2.75 1.05a9.2 9.2 0 0 1 2.5-.34c.85 0 1.71.11 2.5.34 1.9-1.32 2.74-1.05 2.74-1.05.55 1.43.2 2.49.1 2.75.64.71 1.03 1.62 1.03 2.74 0 3.95-2.34 4.82-4.57 5.08.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.02 10.02 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" clipRule="evenodd"/></svg>
          </a>
          <a href="https://www.linkedin.com/in/rekha-m-b8121b296" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-md bg-white/10 hover:bg-lavender/20 text-slate-100 font-medium px-4 py-2">
            LinkedIn
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4"><path d="M6.94 7.5A1.94 1.94 0 1 1 5 5.56 1.94 1.94 0 0 1 6.94 7.5ZM5.25 9h3.38v9.75H5.25Zm5.25 0h3.23v1.33h.05a3.54 3.54 0 0 1 3.19-1.75c3.41 0 4.04 2.24 4.04 5.16v5.01h-3.38v-4.44c0-1.06-.02-2.42-1.48-2.42-1.49 0-1.72 1.16-1.72 2.34v4.52h-3.38Z"/></svg>
          </a>
        </div>
      </div>
    </section>
  )
}

