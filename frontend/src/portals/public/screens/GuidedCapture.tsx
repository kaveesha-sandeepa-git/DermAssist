import { translations } from '../../../i18n'
import { useAppContext } from '../../../app/context'

export default function GuidedCapture() {
  const { mobileStep, language, goMobileStep } = useAppContext()

  return (
    <div id="mob-step-1" className={mobileStep === '1' ? 'space-y-4' : 'hidden space-y-4'}>
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-[#0D7377] uppercase">Step 1 of 4 • Guided Capture</span>
                  <span className="text-[11px] px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200">Lighting:
                    Good</span>
                </div>
                <p className="text-xs text-slate-600 mb-3" data-i18n="captureHint">{translations[language].captureHint}</p>

                <div className="relative h-52 rounded-xl bg-slate-900 overflow-hidden flex items-center justify-center border-2 border-slate-700">
                  <div className="w-full h-full lesion-base opacity-95 flex items-center justify-center">
                    <div className="w-36 h-36 rounded-full border-2 border-dashed border-white shadow-[0_0_0_999px_rgba(15,23,42,0.45)] flex items-center justify-center">
                      <span className="text-[10px] text-white/90 bg-black/50 px-2 py-0.5 rounded">Target Lesion</span>
                    </div>
                  </div>
                  <div className="absolute bottom-2 inset-x-2 flex justify-between text-[10px] text-white bg-black/60 px-2.5 py-1 rounded-lg">
                    <span>Focus: Sharp</span>
                    <span>Model: PAD-UFES-20</span>
                  </div>
                </div>

                <label className="flex items-start gap-2.5 mt-3 text-xs text-slate-700 cursor-pointer">
                  <input type="checkbox" id="consent-check" defaultChecked className="mt-0.5 w-4 h-4 accent-[#0284C7]" />
                  <span data-i18n="consentText">{translations[language].consentText}</span>
                </label>
              </div>

              <button onClick={() => goMobileStep(2)} className="w-full touch-target bg-[#0284C7] hover:bg-sky-700 text-white font-semibold rounded-xl py-3 text-sm shadow transition">
                <span data-i18n="btnCapture">{translations[language].btnCapture}</span>
              </button>
              <button onClick={() => goMobileStep('error')} className="w-full touch-target bg-white hover:bg-amber-50 text-amber-800 border border-amber-300 font-semibold rounded-xl py-2.5 text-xs transition">
                Simulate Blurry / Dark Photo (Test Recovery Path)
              </button>
            </div>
  )
}
