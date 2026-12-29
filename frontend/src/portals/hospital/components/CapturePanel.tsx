import { useAppContext } from '../../../app/context'

export default function CapturePanel() {
  const {
    clinicTab, activePatient, setClinicTab, captureRunning, captureAndRunAI, captureHeatmapOn,
    setCaptureHeatmapOn, selectedLesion, setSelectedLesion, lensMode, setLensModeValue,
  } = useAppContext()

  return (
    <div id="clinic-panel-capture" className={clinicTab === 'capture' ? 'space-y-5' : 'hidden space-y-5'}>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <h2 className="text-lg font-bold text-[#0F2942]">Step 2: Clinical Lesion Photo Capture & AI Service (<span
                    id="bm-pt-label">{`${activePatient.id} (${activePatient.name})`}</span>)</h2>
                <p className="text-xs text-slate-600">Pin the lesion on the patient's body map, capture or upload a clinical
                  lens photo, and run the ISIC AI service.</p>
              </div>
              <button onClick={() => setClinicTab('compare')} id="btn-to-compare" className="px-4 py-2 rounded-xl bg-[#0F2942] hover:bg-slate-800 text-white text-xs font-semibold shadow">
                View Longitudinal Comparison →
              </button>
            </div>

            <div className="grid lg:grid-cols-12 gap-6">
              
              <div className="lg:col-span-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center">
                <div className="w-full flex justify-between items-center mb-2">
                  <span className="text-xs font-bold text-[#0F2942]">Patient Body Map</span>
                  <span className="text-[11px] text-[#0284C7] font-semibold">Click pin to select</span>
                </div>

                <svg viewBox="0 0 200 340" className="h-60 w-auto select-none">
                  <circle cx="100" cy="32" r="18" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
                  <path
                    d="M72 56 L128 56 L142 145 L126 148 L120 95 L120 185 L126 315 L106 315 L100 205 L94 315 L74 315 L80 185 L80 95 L74 148 L58 145 Z"
                    fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
                  <g className="cursor-pointer" onClick={() => setSelectedLesion('L1')}>
                    <circle cx="135" cy="122" r="11" fill="#0284C7" fillOpacity="0.25" />
                    <circle cx="135" cy="122" r="6" fill="#0284C7" stroke="#FFFFFF" strokeWidth="2" />
                    <text x="146" y="125" fontSize="10" fontWeight="bold" fill="#0F2942">#L1</text>
                  </g>
                  <g className="cursor-pointer" onClick={() => setSelectedLesion('L2')}>
                    <circle cx="92" cy="88" r="11" fill="#0D7377" fillOpacity="0.15" />
                    <circle cx="92" cy="88" r="6" fill="#0D7377" stroke="#FFFFFF" strokeWidth="2" />
                    <text x="68" y="91" fontSize="10" fontWeight="bold" fill="#0F2942">#L2</text>
                  </g>
                </svg>

                <div className="w-full space-y-2 mt-2 text-xs">
                  <button onClick={() => setSelectedLesion('L1')} id="btn-lesion-L1" className={`w-full p-2.5 rounded-lg border-2 text-left ${selectedLesion === 'L1' ? 'border-[#0284C7] bg-sky-50' : 'border-slate-200 bg-white'}`}>
                    <div className="font-bold text-[#0F2942]" id="pin-l1-title">{activePatient.site}</div>
                    <div className="text-[10px] text-slate-600" id="pin-l1-sub">{activePatient.photoCaptured ? 'Photo Captured • AI Analyzed' : 'Awaiting Hospital Photo'}</div>
                  </button>
                </div>
              </div>

              
              <div className="lg:col-span-8 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-bold text-sm text-[#0F2942]" id="selected-lesion-title">Clinical Imaging Station — Lesion #{selectedLesion}</h3>
                  <div className="flex rounded-lg border border-slate-300 overflow-hidden text-xs font-semibold">
                    <button onClick={() => setLensModeValue('dermoscope')} id="lens-derm" className={`px-3 py-1.5 ${lensMode === 'dermoscope' ? 'bg-[#0F2942] text-white' : 'bg-white text-slate-700'}`}>Dermoscope Lens (10x)</button>
                    <button onClick={() => setLensModeValue('macro')} id="lens-macro" className={`px-3 py-1.5 ${lensMode === 'macro' ? 'bg-[#0F2942] text-white' : 'bg-white text-slate-700'}`}>Macro DSLR</button>
                  </div>
                </div>

                
                <div id="clinic-capture-box" className="relative h-52 rounded-xl overflow-hidden border-2 border-dashed border-slate-300 bg-slate-900 flex flex-col items-center justify-center text-white">
                  
                  <div id="pre-capture-view" className={`text-center p-4 space-y-2${activePatient.photoCaptured ? " hidden" : ""}`}>
                    <div className="w-12 h-12 rounded-full bg-white/10 mx-auto flex items-center justify-center text-xl">📷
                    </div>
                    <div className="font-bold text-sm">Hospital Camera / Dermatoscope Ready</div>
                    <p className="text-[11px] text-slate-300 max-w-md">
                      Position the polarized dermatoscope or calibrated macro camera over the patient's lesion, then
                      capture to run the ISIC AI service.
                    </p>
                  </div>

                  
                  <div id="post-capture-view" className={`w-full h-full relative lesion-followup flex items-center justify-center${activePatient.photoCaptured ? "" : " hidden"}`}>
                    <div id="capture-hm-overlay" className="absolute inset-0 heatmap-overlay-followup transition-opacity duration-300" style={{ opacity: captureHeatmapOn ? 1 : 0 }}></div>
                    <div className="relative z-10 w-44 border-t-2 border-b-2 border-dashed border-sky-300 py-6 flex items-center justify-between px-1">
                      <span className="w-2 h-2 rounded-full bg-[#0284C7]"></span>
                      <span className="bg-[#0F2942]/95 text-white text-[11px] font-bold px-2.5 py-0.5 rounded shadow">
                        Calibrated: 6.4 mm
                      </span>
                      <span className="w-2 h-2 rounded-full bg-[#0284C7]"></span>
                    </div>
                    <div className="absolute top-2 left-2 bg-black/70 text-white text-[10px] px-2.5 py-1 rounded" id="lens-badge">
                      {lensMode === 'dermoscope' ? 'Captured via Polarized Dermatoscope (10x) • ISIC AI Analyzed' : 'Captured via Clinical Macro DSLR • ISIC AI Analyzed'}
                    </div>
                    <button onClick={() => setCaptureHeatmapOn((value) => !value)} id="btn-cap-hm" className="absolute bottom-2 right-2 bg-white/95 text-[#0F2942] text-[10px] font-bold px-2.5 py-1 rounded shadow">
                      Grad-CAM Heatmap: {captureHeatmapOn ? 'ON' : 'OFF'}
                    </button>
                  </div>
                </div>

                
                <div className="flex flex-wrap items-center justify-between gap-3 bg-[#F8FAFC] p-3.5 rounded-xl border border-slate-200 text-xs">
                  <div className="flex flex-wrap gap-4">
                    <label className="flex items-center gap-1.5 font-medium text-slate-700 cursor-pointer">
                      <input type="checkbox" id="obs-growth" defaultChecked className="accent-[#0284C7]" /> Rapid Growth Observed
                    </label>
                    <label className="flex items-center gap-1.5 font-medium text-slate-700 cursor-pointer">
                      <input type="checkbox" id="obs-bleed" defaultChecked className="accent-[#0284C7]" /> Surface Ulceration /
                      Bleeding
                    </label>
                  </div>
                  <button onClick={() => captureAndRunAI()} id="btn-run-ai" className={`touch-target px-5 py-2.5 rounded-xl bg-[#0284C7] hover:bg-sky-700 text-white font-bold text-xs shadow transition ${captureRunning ? 'ai-running-pulse' : ''}`}>
                    {captureRunning ? '⏳ Running ISIC AI & Grad-CAM Service...' : activePatient.photoCaptured ? '📷 Re-Capture Photo & Re-Run AI' : '📷 Capture Photo & Run AI Service'}
                  </button>
                </div>

                
                <div id="ai-service-output" className={`space-y-3 pt-1${activePatient.photoCaptured ? "" : " hidden"}`}>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#0D7377] uppercase">✓ Hospital AI Service Completed (ISIC
                      EfficientNet-B0 + Grad-CAM + Risk Fusion)</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#DC2626] text-white text-[11px] font-bold">▲ HIGH
                      CONCERN (0.86)</span>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-3 text-xs">
                    <div className="p-3 rounded-xl bg-[#F8FAFC] border border-slate-200">
                      <div className="text-slate-500">1. Image Quality Gate</div>
                      <div className="font-bold text-[#16A34A] mt-0.5">Passed (Sharpness 94/100)</div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#F8FAFC] border border-slate-200">
                      <div className="text-slate-500">2. Top ISIC Model Class</div>
                      <div className="font-bold text-[#0F2942] mt-0.5">Squamous Cell (SCC) — 61%</div>
                    </div>
                    <div className="p-3 rounded-xl bg-red-50 border border-red-200">
                      <div className="text-red-700">3. Recommended Action</div>
                      <div className="font-bold text-[#DC2626] mt-0.5">Schedule Biopsy / Referral</div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
  )
}
