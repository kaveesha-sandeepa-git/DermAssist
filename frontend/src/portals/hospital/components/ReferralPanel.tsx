import { useAppContext } from '../../../app/context'

export default function ReferralPanel() {
  const {
    clinicTab, tenant, activePatient, referralExported, setReferralExported,
  } = useAppContext()

  return (
    <div id="clinic-panel-referral" className={clinicTab === 'referral' ? 'space-y-5' : 'hidden space-y-5'}>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <h2 className="text-lg font-bold text-[#0F2942]">Step 4: Deterministic Risk Fusion & Tertiary Oncology
                  Referral</h2>
                <p className="text-xs text-slate-600">Standardized visual & clinical referral packet for Apeksha Hospital
                  (Maharagama) or provincial oncology units.</p>
              </div>
              <button onClick={() => setReferralExported(true)} id="btn-export-apeksha" className="px-4 py-2.5 rounded-xl bg-[#0284C7] hover:bg-sky-700 text-white text-xs font-bold shadow">
                {referralExported ? '✓ Referral PDF Exported' : 'Export Tertiary Referral PDF'}
              </button>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3 text-xs">
                <div className="font-bold text-sm text-[#0F2942]">Inspectable Risk Fusion Breakdown (No LLM Scoring)</div>
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500">
                      <th className="py-1.5">Evidence Factor</th>
                      <th className="py-1.5">Observed Value</th>
                      <th className="py-1.5 text-right">Contribution</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="py-2 font-medium">ISIC Dermoscopy Signal</td>
                      <td>SCC/BCC Combined (0.83)</td>
                      <td className="text-right font-bold text-[#0F2942]">+0.42</td>
                    </tr>
                    <tr>
                      <td className="py-2 font-medium">Longitudinal Size Drift</td>
                      <td>+1.8 mm in 8 weeks</td>
                      <td className="text-right font-bold text-[#DC2626]">+0.26</td>
                    </tr>
                    <tr>
                      <td className="py-2 font-medium">Clinician ABCDE Findings</td>
                      <td>Bleeding + Irregular Border</td>
                      <td className="text-right font-bold text-[#0F2942]">+0.18</td>
                    </tr>
                    <tr className="bg-red-50/70">
                      <td className="py-2 font-bold text-[#0F2942]">Total Deterministic Score</td>
                      <td className="font-bold text-[#DC2626]">HIGH CONCERN</td>
                      <td className="text-right font-bold text-[#DC2626]">0.86 / 1.00</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="bg-white p-5 rounded-2xl border-2 border-[#0F2942] shadow-sm space-y-3 text-xs">
                <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                  <span className="font-bold text-[#0F2942]">TERTIARY ONCOLOGY REFERRAL SUMMARY</span>
                  <span className="px-2 py-0.5 rounded bg-teal-50 text-[#0D7377] font-bold">SL-REF-2026-884</span>
                </div>
                <div className="space-y-1 text-slate-700">
                  <div><strong>Referring Hospital:</strong> <span id="ref-hosp-name">{tenant.referralHospital}</span>
                  </div>
                  <div><strong>Target Tertiary Center:</strong> Apeksha Hospital (National Cancer Institute), Maharagama
                  </div>
                  <div><strong>Patient Record:</strong> <span id="ref-pt-info">{`${activePatient.id} (${activePatient.name}, ${activePatient.demo}) • Site: ${activePatient.site}`}</span></div>
                  <div><strong>Clinical Summary:</strong> Rapidly evolving hyperkeratotic lesion (+1.8 mm over 8 weeks;
                    current diameter 6.4 mm). Punch biopsy scheduled; calibrated hospital dermoscopic images + Grad-CAM
                    attention maps attached.</div>
                </div>
                <div id="export-toast" className={`${referralExported ? '' : 'hidden'} p-2.5 rounded-lg bg-emerald-50 border border-emerald-300 text-emerald-800 font-semibold`}>
                  ✓ Referral Packet (SL-REF-2026-884.pdf) generated with calibrated Baseline & Follow-Up overlays!
                </div>
              </div>
            </div>
          </div>
  )
}
