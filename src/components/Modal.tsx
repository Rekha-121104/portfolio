import React, { useEffect } from 'react'

type ModalProps = {
  open: boolean
  title: string
  onClose: () => void
  children: React.ReactNode
}

export function Modal({ open, title, onClose, children }: ModalProps) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (open) document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [open, onClose])

  if (!open) return null
  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={title}>
      <button aria-label="Close" className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="absolute inset-x-4 sm:inset-x-0 top-20 mx-auto max-w-2xl">
        <div className="glass p-6">
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-xl font-semibold">{title}</h3>
            <button onClick={onClose} className="rounded-md px-3 py-2 bg-white/10 hover:bg-lavender/20" aria-label="Close modal">✕</button>
          </div>
          <div className="mt-4">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}



