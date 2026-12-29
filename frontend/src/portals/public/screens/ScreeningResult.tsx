import { translations } from '../../../i18n'
import { useAppContext } from '../../../app/context'

export default function ScreeningResult() {
  const { mobileStep, language, mobileHeatmapOn, setMobileHeatmapOn, goMobileStep } = useAppContext()

  return (
    <div id="mob-step-3" className={mobileStep === '3' ? 'space-y-4' : 'hidden space-y-4'}>
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#0D7377] uppercase">Step 3 of 4 • XAI Screening Result</span>
                  <button onClick={() => setMobileHeatmapOn((value) => !value)} id="mob-hm-toggle" className={`text-[11px] px-2.5 py-1 rounded-lg font-semibold ${mobileHeatmapOn ? 'bg-[#0284C7] text-white' : 'bg-slate-200 text-slate-700'}`}>
                    {mobileHeatmapOn ? 'Heatmap: ON' : 'Heatmap: OFF'}
                  </button>
                </div>

                <div className="relative h-44 rounded-xl overflow-hidden border border-slate-200 lesion-base">
                  <div id="mob-heatmap-layer" className="absolute inset-0 heatmap-overlay transition-opacity duration-300" style={{ opacity: mobileHeatmapOn ? 1 : 0 }}>
                  </div>
                  <div className="absolute bottom-2 left-2 right-2 bg-white/95 backdrop-blur px-2.5 py-1 rounded text-[10px] text-slate-700 font-medium shadow-sm">
                    Grad-CAM: Warm colors highlight irregular border regions that influenced the AI.
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-red-50 border border-red-200">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-bold text-slate-700">Risk Fusion Concern Level:</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#DC2626] text-white text-xs font-bold">
                      ▲ HIGH CONCERN
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-1 h-2 rounded-full overflow-hidden bg-slate-200">
                    <div className="bg-[#16A34A]/30"></div>
                    <div className="bg-[#D97706]/30"></div>
                    <div className="bg-[#DC2626]"></div>
                  </div>
                  <div className="flex justify-between text-[10px] font-semibold text-slate-500 mt-1">
                    <span>LOW</span>
                    <span>MODERATE</span>
                    <span className="text-[#DC2626] font-bold">HIGH</span>
                  </div>
                </div>

                <div>
                  <div className="text-xs font-bold text-[#0F2942] mb-1">Why was this flagged?</div>
                  <ul className="text-xs text-slate-700 space-y-1 list-disc pl-4">
                    <li>Visual pattern asymmetry detected by EfficientNet-B0</li>
                    <li>Reported recent lesion growth / shape change</li>
                    <li>Reported multi-color / uneven pigmentation</li>
                  </ul>
                </div>

                <details className="bg-[#F8FAFC] border border-slate-200 rounded-lg p-2.5 text-xs">
                  <summary className="font-semibold text-[#0284C7] cursor-pointer">View Plain-Language RAG Guidance &
                    Sources</summary>
                  <p className="text-slate-600 mt-2 leading-relaxed" data-i18n="ragText">{translations[language].ragText}</p>
                  <div className="mt-2 pt-2 border-t border-slate-200 text-[10px] text-slate-500">
                    Sources: Sri Lanka NCCP Skin Health Guide; NICE NG12 Referral Criteria.
                  </div>
                </details>
              </div>

              <button onClick={() => goMobileStep(4)} className="w-full touch-target bg-[#0284C7] hover:bg-sky-700 text-white font-semibold rounded-xl py-3 text-sm shadow">
                Find Nearest Dermatology Clinic →
              </button>
            </div>
  )
}
