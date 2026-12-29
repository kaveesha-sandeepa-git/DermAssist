import { useAppContext } from '../../../app/context'

export default function ComparisonPanel() {
  const {
    clinicTab, activePatient, setClinicTab, clinicHeatmapOn, setClinicHeatmapOn,
  } = useAppContext()

  return (
    <div id="clinic-panel-compare" className={clinicTab === 'compare' ? 'space-y-5' : 'hidden space-y-5'}>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <h2 className="text-lg font-bold text-[#0F2942]">Step 3: Longitudinal Hospital Visit Comparison — <span
                    id="cmp-pt-label">{`${activePatient.id} — ${activePatient.site}`}</span></h2>
                <p className="text-xs text-slate-600">Side-by-side comparison of hospital baseline vs. follow-up clinical
                  captures and Grad-CAM heatmaps.</p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => setClinicHeatmapOn((value) => !value)} id="clinic-hm-toggle" className={`px-3.5 py-2 rounded-xl text-xs font-semibold shadow ${clinicHeatmapOn ? 'bg-[#0D7377] text-white' : 'bg-slate-200 text-slate-700'}`}>
                  Grad-CAM Overlay: {clinicHeatmapOn ? 'ON' : 'OFF'}
                </button>
                <button onClick={() => setClinicTab('referral')} className="px-3.5 py-2 rounded-xl bg-[#0284C7] text-white text-xs font-semibold shadow">
                  Prepare Apeksha Referral →
                </button>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
                <div className="flex justify-between items-center">
                  <span className="px-2.5 py-1 rounded bg-slate-100 text-[#0F2942] text-xs font-bold">VISIT 1 • HOSPITAL
                    BASELINE (14 OCT 2026)</span>
                  <span className="text-xs font-bold text-slate-700">Diameter: 4.6 mm</span>
                </div>
                <div className="relative h-52 rounded-xl overflow-hidden border border-slate-200 lesion-base">
                  <div className="clinic-hm-layer absolute inset-0 heatmap-overlay transition-opacity duration-300" style={{ opacity: clinicHeatmapOn ? 1 : 0 }}></div>
                </div>
                <div className="text-xs text-slate-600 flex justify-between">
                  <span>Fusion Score: <strong className="text-amber-700">Moderate (0.54)</strong></span>
                  <span>Action: 6-Week Dermoscopy Monitoring</span>
                </div>
              </div>

              <div className="bg-white p-4 rounded-2xl border-2 border-[#0284C7] shadow-sm space-y-3">
                <div className="flex justify-between items-center">
                  <span className="px-2.5 py-1 rounded bg-[#0284C7] text-white text-xs font-bold">VISIT 2 • HOSPITAL
                    FOLLOW-UP (08 DEC 2026)</span>
                  <span className="text-xs font-bold text-[#DC2626]">Diameter: 6.4 mm (+1.8 mm)</span>
                </div>
                <div className="relative h-52 rounded-xl overflow-hidden border border-slate-200 lesion-followup">
                  <div className="clinic-hm-layer absolute inset-0 heatmap-overlay-followup transition-opacity duration-300" style={{ opacity: clinicHeatmapOn ? 1 : 0 }}>
                  </div>
                </div>
                <div className="text-xs text-slate-600 flex justify-between">
                  <span>Fusion Score: <strong className="text-[#DC2626]">High Concern (0.86)</strong></span>
                  <span>Action: Biopsy & Tertiary Oncology Referral</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-2.5">
              <div className="text-xs font-bold text-[#0F2942]">ISIC Dermoscopy Classifier — 6-Class Probability Vector
                (Visit 2)</div>
              <div className="grid sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <div className="flex justify-between mb-1"><span>Squamous Cell Carcinoma (SCC)</span><strong>61%</strong>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="bg-[#DC2626] h-full w-[61%]"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1"><span>Basal Cell Carcinoma (BCC)</span><strong>22%</strong>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="bg-[#D97706] h-full w-[22%]"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1"><span>Actinic Keratosis
                      (Pre-malignant)</span><strong>11%</strong></div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="bg-[#0284C7] h-full w-[11%]"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
  )
}
