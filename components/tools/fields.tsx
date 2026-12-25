'use client'

// Small form parts shared by the newer tools.

export function Choice<T extends string>({ label, hint, value, onChange, options }: {
  label: string
  hint?: string
  value: T
  onChange: (v: T) => void
  options: { value: T; label: string; sub?: string }[]
}) {
  return (
    <fieldset className="mt-6">
      <legend className="text-sm font-bold text-gray-900">{label}</legend>
      {hint && <p className="text-xs text-gray-500 mt-1 leading-relaxed">{hint}</p>}
      <div className="grid gap-2 mt-2">
        {options.map((o) => (
          <button key={o.value} type="button" aria-pressed={value === o.value} onClick={() => onChange(o.value)}
            className={`text-start rounded-xl border-2 px-4 py-3 text-sm transition-colors ${value === o.value ? 'border-green-500 bg-green-50 text-green-800 font-semibold' : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'}`}>
            {o.label}
            {o.sub && <span className="block text-xs font-normal text-gray-500 mt-0.5 leading-relaxed">{o.sub}</span>}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

export function Check({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className={`mt-3 flex items-start gap-3 rounded-xl border-2 px-4 py-3 text-sm cursor-pointer ${checked ? 'border-green-500 bg-green-50 text-green-800' : 'border-gray-200 bg-white text-gray-700'}`}>
      <input type="checkbox" className="mt-0.5 w-4 h-4 accent-green-600 shrink-0" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      {label}
    </label>
  )
}

export function TextField({ label, value, onChange, type = 'text', hint, dir, placeholder }: {
  label: string
  value: string
  onChange: (v: string) => void
  type?: 'text' | 'date' | 'number'
  hint?: string
  dir?: 'ltr' | 'rtl'
  placeholder?: string
}) {
  return (
    <label className="block mt-4">
      <span className="block text-sm font-bold text-gray-900 mb-1">{label}</span>
      <input type={type} value={value} dir={dir} placeholder={placeholder} min={type === 'number' ? 0 : undefined}
        inputMode={type === 'number' ? 'decimal' : undefined} onChange={(e) => onChange(e.target.value)}
        className="w-full border-2 border-gray-200 rounded-xl px-3 py-2.5 text-base text-gray-900 bg-white focus:outline-none focus:border-green-500" />
      {hint && <span className="block text-xs text-gray-500 mt-1 leading-relaxed">{hint}</span>}
    </label>
  )
}
