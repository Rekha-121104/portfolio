import React, { useState } from 'react'

export function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('rekhakoteeswari12@gmail.com')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<{name?: string; email?: string; message?: string}>({})
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const next: typeof errors = {}
    if (!name.trim()) next.name = 'Please enter your name.'
    if (!email.trim()) next.email = 'Please enter your email.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Please enter a valid email.'
    if (!message.trim()) next.message = 'Please enter a message.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitted(true)
  }

  return (
    <section id="contact" className="mt-20 mb-16 scroll-mt-24 animate-fadeIn">
      <div className="glass px-6 sm:px-10 py-12">
        <h2 className="text-3xl font-semibold">Contact</h2>
        <p className="mt-2 text-slate-300">Have a project in mind? Let’s talk.</p>
        <div className="mt-4 text-slate-300">
          <div><span className="text-slate-400">Email:</span> <a className="text-lavenderLight hover:text-lavender" href="mailto:rekhakoteeswari12@gmail.com">rekhakoteeswari12@gmail.com</a></div>
          <div className="mt-1"><span className="text-slate-400">Phone:</span> <a className="text-lavenderLight hover:text-lavender" href="tel:+918148409766">+91 81484 09766</a></div>
          <div className="mt-1"><span className="text-slate-400">Location:</span> Arani, Tamil Nadu</div>
        </div>
        <form className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4" noValidate onSubmit={onSubmit}>
          <div>
            <label className="block text-sm text-slate-300" htmlFor="name">Name</label>
            <input id="name" value={name} onChange={e=>setName(e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-err' : undefined} className="mt-1 w-full rounded-md bg-white/10 px-3 py-2 outline-none focus:ring-2 focus:ring-lavender placeholder:text-slate-400" placeholder="Your name" />
            {errors.name && <p id="name-err" className="mt-1 text-sm text-pink-300">{errors.name}</p>}
          </div>
          <div>
            <label className="block text-sm text-slate-300" htmlFor="email">Email</label>
            <input id="email" value={email} onChange={e=>setEmail(e.target.value)} type="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-err' : undefined} className="mt-1 w-full rounded-md bg-white/10 px-3 py-2 outline-none focus:ring-2 focus:ring-lavender placeholder:text-slate-400" placeholder="you@example.com" />
            {errors.email && <p id="email-err" className="mt-1 text-sm text-pink-300">{errors.email}</p>}
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm text-slate-300" htmlFor="message">Message</label>
            <textarea id="message" value={message} onChange={e=>setMessage(e.target.value)} rows={5} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'msg-err' : undefined} className="mt-1 w-full rounded-md bg-white/10 px-3 py-2 outline-none focus:ring-2 focus:ring-lavender placeholder:text-slate-400" placeholder="Say hello..." />
            {errors.message && <p id="msg-err" className="mt-1 text-sm text-pink-300">{errors.message}</p>}
          </div>
          <div className="sm:col-span-2">
            <button type="submit" className="rounded-md bg-lavender hover:bg-lavenderDark text-charcoalDark font-semibold px-5 py-3">Send</button>
            {submitted && <span className="ml-3 text-sm text-lavenderLight">Thanks! I’ll get back to you soon.</span>}
          </div>
        </form>
      </div>
    </section>
  )
}

