import { useAppContext } from '../app/context'
import type { Portal } from '../shared/types'

const portals: { id: Portal; label: string }[] = [
  { id: 'landing', label: 'Home' },
  { id: 'public', label: 'Portal A: Public Mobile App' },
  { id: 'register', label: 'Hospital Sign Up (SaaS)' },
  { id: 'clinic', label: 'Portal B: Hospital SaaS' },
]

export default function TopNavigation() {
  const { portal, switchPortal, setLanguage, languageButtonClass } = useAppContext()

  return (
    <header className="bg-[#0F2942] text-white shadow-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <button type="button" className="flex items-center gap-3 cursor-pointer text-left" onClick={() => switchPortal('landing')}>
          <span className="w-9 h-9 rounded-lg bg-[#0D7377] flex items-center justify-center font-bold text-lg shadow-inner border border-teal-400/30">D+</span>
          <span>
            <span className="block font-bold text-base tracking-tight leading-none">DermAssist</span>
            <span className="block text-[11px] text-teal-200 mt-0.5">Explainable Skin Triage & Clinical SaaS</span>
          </span>
        </button>

        <nav className="flex flex-wrap items-center bg-[#183B5C] p-1 rounded-xl border border-slate-600/50 gap-1" aria-label="Portal Switcher">
          {portals.map(({ id, label }) => (
            <button
              key={id}
              id={`nav-${id}`}
              onClick={() => switchPortal(id)}
              className={portal === id
                ? 'px-3 py-1.5 rounded-lg text-xs font-semibold transition bg-[#0284C7] text-white'
                : 'px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-200 hover:text-white transition'}
            >
              {label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-1 bg-[#183B5C] p-1 rounded-lg border border-slate-600/50" role="group" aria-label="Language Selector">
          <button onClick={() => setLanguage('en')} className={languageButtonClass('en')}>EN</button>
          <button onClick={() => setLanguage('si')} className={languageButtonClass('si')}>සිංහල</button>
          <button onClick={() => setLanguage('ta')} className={languageButtonClass('ta')}>தமிழ்</button>
        </div>
      </div>
    </header>
  )
}
