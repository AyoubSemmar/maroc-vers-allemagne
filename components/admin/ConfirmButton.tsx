'use client'

/** Submit button that asks first. For actions that cannot be undone. */
export default function ConfirmButton({ message, children, className = 'adm-link adm-link--danger' }: {
  message: string; children: React.ReactNode; className?: string
}) {
  return (
    <button
      type="submit" className={className} style={{ background: 'none', border: 0, cursor: 'pointer' }}
      onClick={(e) => { if (!confirm(message)) e.preventDefault() }}
    >
      {children}
    </button>
  )
}
