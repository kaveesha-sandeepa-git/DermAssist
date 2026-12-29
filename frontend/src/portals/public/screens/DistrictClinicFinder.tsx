import { districtClinics } from '../../../features/prototype/data'
import { useAppContext } from '../../../app/context'

export default function DistrictClinicFinder() {
  const { mobileStep, district, summarySaved, goMobileStep, updateClinicCard, setSummarySaved } = useAppContext()

  return (
    <div id="mob-step-4" className={mobileStep === '4' ? 'space-y-4' : 'hidden space-y-4'}>
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-3">
                <span className="text-xs font-bold text-[#0D7377] uppercase">Step 4 of 4 • Care Guidance</span>
                <h3 className="font-bold text-base text-[#0F2942]">Visit a District Skin Clinic First</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  You do <strong>not</strong> need to travel straight to Apeksha Hospital (Maharagama) for an initial
                  skin check. Visit your local government OPD dermatology clinic or a registered skin specialist first:
                </p>

                <div>
                  <label htmlFor="district-select" className="block text-xs font-bold text-[#0F2942] mb-1">Select Your
                    District:</label>
                  <select id="district-select" value={district} onChange={updateClinicCard} className="w-full touch-target rounded-xl border border-slate-300 px-3 text-xs font-semibold text-[#0F2942] bg-white">
                    <option value="colombo">Colombo District</option>
                    <option value="kandy">Kandy District</option>
                    <option value="galle">Galle District</option>
                    <option value="anuradhapura">Anuradhapura District</option>
                  </select>
                </div>

                <div id="clinic-result-card" className="p-3.5 rounded-xl bg-teal-50 border border-teal-200 space-y-1">
                  <div className="text-[11px] font-bold text-[#0D7377] uppercase">Recommended First-Contact Clinic</div>
                  <div className="font-bold text-sm text-[#0F2942]" id="clinic-name">{districtClinics[district].name}</div>
                  <div className="text-xs text-slate-600" id="clinic-hours">{districtClinics[district].hours}</div>
                  <div className="text-[11px] text-slate-500 pt-1" id="clinic-pathway">{districtClinics[district].pathway}</div>
                </div>

                <button onClick={() => setSummarySaved(true)} id="btn-download-card" className={`w-full touch-target ${summarySaved ? 'bg-[#16A34A]' : 'bg-[#0284C7] hover:bg-sky-700'} text-white font-semibold rounded-xl py-2.5 text-xs shadow`}>
                  {summarySaved ? '✓ Personal Summary Card Saved (DermAssist_SelfCheck.pdf)' : 'Save 1-Page Personal Summary Card'}
                </button>
              </div>

              <button onClick={() => goMobileStep(3)} className="w-full touch-target bg-white border border-slate-300 text-slate-700 font-semibold rounded-xl py-2.5 text-xs">
                ← Back to Screening Result
              </button>
            </div>
  )
}
