import { useAppContext } from '../../../app/context'

export default function QualityRecovery() {
  const { mobileStep, goMobileStep } = useAppContext()

  return (
    <div id="mob-step-error" className={mobileStep === 'error' ? 'space-y-4' : 'hidden space-y-4'}>
              <div className="bg-white p-5 rounded-xl border-2 border-amber-500 shadow-sm space-y-3">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 text-xs font-bold">
                  ⚠ Image Quality Check Failed
                </div>
                <h3 className="font-bold text-base text-[#0F2942]">Photo Too Blurry / Low Brightness</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  To prevent misleading AI results, DermAssist rejected this image (Blur Score: 34/100). Please retake
                  the photo:
                </p>
                <ul className="text-xs text-slate-700 space-y-1.5 bg-amber-50/70 p-3 rounded-lg border border-amber-200">
                  <li>1. Move to a well-lit area or turn on camera flash.</li>
                  <li>2. Tap the screen to focus directly on the skin spot.</li>
                  <li>3. Hold steady at ~15 cm distance.</li>
                </ul>
              </div>
              <button onClick={() => goMobileStep(1)} className="w-full touch-target bg-[#0284C7] hover:bg-sky-700 text-white font-semibold rounded-xl py-3 text-sm shadow">
                ← Retake Photo
              </button>
            </div>
  )
}
