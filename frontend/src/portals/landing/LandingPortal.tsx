import { translations } from '../../i18n'
import { useAppContext } from '../../app/context'

export default function LandingPortal() {
  const { language, switchPortal } = useAppContext()

  return (
    <section id="view-landing" className="space-y-8">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-teal-50 text-[#0D7377] border border-teal-200 mb-3">
            Two Independent Applications • Domain-Dedicated AI
          </span>
          <h1 className="text-2xl md:text-3xl font-bold text-[#0F2942] leading-tight" data-i18n="heroTitle">{translations[language].heroTitle}</h1>
          <p className="text-slate-600 mt-3 text-sm md:text-base leading-relaxed" data-i18n="heroDesc">{translations[language].heroDesc}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-8">
          
          <div className="rounded-2xl border-2 border-teal-600/20 bg-[#F8FAFC] p-6 flex flex-col justify-between hover:border-[#0D7377] transition shadow-sm">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 rounded-lg bg-[#0D7377] text-white text-xs font-bold">INDEPENDENT APP A • B2C
                  PUBLIC</span>
                <span className="text-xs font-semibold text-[#0D7377]">Zero-Login • Smartphone AI</span>
              </div>
              <h2 className="text-xl font-bold text-[#0F2942]" data-i18n="cardATitle">{translations[language].cardATitle}</h2>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed" data-i18n="cardADesc">{translations[language].cardADesc}</p>
              <ul className="mt-4 space-y-1.5 text-xs text-slate-700 font-medium">
                <li>✓ Automated Blur & Brightness Quality Gate (with Retake Recovery)</li>
                <li>✓ Smartphone-Trained EfficientNet-B0 (PAD-UFES-20) + Grad-CAM</li>
                <li>✓ Plain-Language RAG Guidance (EN / සිංහල / தமிழ்) & District Clinic Finder</li>
              </ul>
            </div>
            <button onClick={() => switchPortal('public')} className="mt-6 w-full touch-target bg-[#0284C7] hover:bg-sky-700 text-white font-semibold rounded-xl py-3 px-4 text-sm shadow transition flex items-center justify-center gap-2">
              <span data-i18n="launchPublic">{translations[language].launchPublic}</span> →
            </button>
          </div>

          
          <div className="rounded-2xl border-2 border-[#0F2942]/20 bg-[#F8FAFC] p-6 flex flex-col justify-between hover:border-[#0F2942] transition shadow-sm">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 rounded-lg bg-[#0F2942] text-white text-xs font-bold">INDEPENDENT PLATFORM B •
                  B2B SAAS</span>
                <span className="text-xs font-semibold text-[#0F2942]">Hospital & Clinic Workspace</span>
              </div>
              <h2 className="text-xl font-bold text-[#0F2942]" data-i18n="cardBTitle">{translations[language].cardBTitle}</h2>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed" data-i18n="cardBDesc">{translations[language].cardBDesc}</p>
              <ul className="mt-4 space-y-1.5 text-xs text-slate-700 font-medium">
                <li>✓ Self-Service Hospital Registration & Isolated Patient Registry</li>
                <li>✓ On-Site Clinical Photo Capture → Automated ISIC AI & Grad-CAM Pipeline</li>
                <li>✓ Longitudinal Visit Comparison & Standardized Apeksha Referral PDF</li>
              </ul>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <button onClick={() => switchPortal('register')} className="touch-target bg-white hover:bg-slate-100 text-[#0F2942] border-2 border-[#0F2942] font-semibold rounded-xl py-3 px-3 text-xs transition">
                Register Hospital
              </button>
              <button onClick={() => switchPortal('clinic')} className="touch-target bg-[#0F2942] hover:bg-slate-800 text-white font-semibold rounded-xl py-3 px-3 text-xs shadow transition">
                Open Hospital SaaS →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
