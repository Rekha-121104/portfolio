import React from 'react'

export function About() {
  return (
    <section id="about" className="mt-20 scroll-mt-24">
      <div className="glass px-6 sm:px-10 py-12">
        <h2 className="text-3xl font-semibold">About Me</h2>
        <p className="mt-4 text-slate-300 leading-relaxed">
          Motivated and detail-oriented final-year B.E. Computer Science student with a strong foundation in web development and hands-on experience in the MERN stack (MongoDB, Express.js, React, Node.js). Seeking an opportunity to apply my technical and problem-solving skills in a dynamic organization where I can contribute to building innovative web solutions, enhance my professional growth, and gain practical industry experience.
        </p>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-xl bg-lavender/10 p-4">
            <div className="text-slate-400 text-sm">Internship</div>
            <div className="text-slate-100 font-semibold">1 month</div>
          </div>
          <div className="rounded-xl bg-lavender/10 p-4">
            <div className="text-slate-400 text-sm">Location</div>
            <div className="text-slate-100 font-semibold">Arani, Tamil Nadu</div>
          </div>
          <div className="rounded-xl bg-lavender/10 p-4">
            <div className="text-slate-400 text-sm">Focus</div>
            <div className="text-slate-100 font-semibold">Full Stack (MERN)</div>
          </div>
        </div>
      </div>
    </section>
  )
}

