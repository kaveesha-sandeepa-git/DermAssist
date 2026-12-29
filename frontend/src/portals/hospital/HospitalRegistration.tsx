import { useAppContext } from '../../app/context'

export default function HospitalRegistration() {
  const { registerHospitalTenant } = useAppContext()

  return (
    <section id="view-register">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="bg-[#0F2942] text-white p-6">
          <span className="px-2.5 py-1 rounded bg-[#0D7377] text-white text-[11px] font-bold uppercase">Standalone B2B
            Clinical SaaS</span>
          <h2 className="text-xl font-bold mt-2">Register Your Hospital or Dermatology Clinic</h2>
          <p className="text-xs text-slate-300 mt-1">
            Create an isolated hospital workspace to register skin cancer patients, capture clinical lesion photos
            on-site, run AI analysis, and manage oncology referrals.
          </p>
        </div>

        <form onSubmit={registerHospitalTenant} className="p-6 space-y-5 text-xs">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-[#0F2942] mb-1">Hospital / Clinic Name *</label>
              <input type="text" id="reg-hosp-name" name="hospitalName" required defaultValue="Kandy Skin & Laser Specialist Clinic" className="w-full touch-target rounded-xl border border-slate-300 px-3.5 text-slate-800 font-medium" />
            </div>
            <div>
              <label className="block font-bold text-[#0F2942] mb-1">Facility Type *</label>
              <select id="reg-hosp-type" className="w-full touch-target rounded-xl border border-slate-300 px-3.5 text-slate-800 font-medium bg-white">
                <option value="Private Dermatology Clinic">Private Dermatology Clinic (PHSRC Registered)</option>
                <option value="Government Teaching / Base Hospital">Government Teaching / District General Hospital
                </option>
                <option value="Surgical / Oncology Unit">Surgical / Provincial Oncology Unit</option>
              </select>
            </div>
            <div>
              <label className="block font-bold text-[#0F2942] mb-1">District *</label>
              <select id="reg-hosp-district" name="hospitalDistrict" className="w-full touch-target rounded-xl border border-slate-300 px-3.5 text-slate-800 font-medium bg-white">
                <option value="Kandy">Kandy District</option>
                <option value="Colombo">Colombo District</option>
                <option value="Galle">Galle District</option>
                <option value="Anuradhapura">Anuradhapura District</option>
                <option value="Jaffna">Jaffna District</option>
              </select>
            </div>
            <div>
              <label className="block font-bold text-[#0F2942] mb-1">PHSRC / Ministry Facility Reg. No *</label>
              <input type="text" id="reg-hosp-license" required defaultValue="PHSRC/MC/2026/0418" className="w-full touch-target rounded-xl border border-slate-300 px-3.5 text-slate-800 font-medium" />
            </div>
            <div>
              <label className="block font-bold text-[#0F2942] mb-1">Lead Dermatologist / Admin Name *</label>
              <input type="text" id="reg-doc-name" name="doctorName" required defaultValue="Dr. S. Wickramasinghe" className="w-full touch-target rounded-xl border border-slate-300 px-3.5 text-slate-800 font-medium" />
            </div>
            <div>
              <label className="block font-bold text-[#0F2942] mb-1">SLMC Registration Number *</label>
              <input type="text" id="reg-doc-slmc" name="slmc" required defaultValue="SLMC #31094" className="w-full touch-target rounded-xl border border-slate-300 px-3.5 text-slate-800 font-medium" />
            </div>
          </div>

          
          <div>
            <label className="block font-bold text-[#0F2942] mb-2">Select SaaS Workspace Tier</label>
            <div className="grid sm:grid-cols-3 gap-3">
              <label className="p-3.5 rounded-xl border-2 border-[#0284C7] bg-sky-50/60 cursor-pointer">
                <input type="radio" name="saas-plan" defaultValue="Clinic Pro" defaultChecked className="accent-[#0284C7] mr-1.5" />
                <span className="font-bold text-[#0F2942]">Clinic Pro (SaaS)</span>
                <p className="text-[11px] text-slate-600 mt-1">Unlimited patient enrollments, ISIC dermoscopy AI,
                  longitudinal tracking & Apeksha PDF export.</p>
              </label>
              <label className="p-3.5 rounded-xl border border-slate-200 bg-[#F8FAFC] cursor-pointer">
                <input type="radio" name="saas-plan" defaultValue="Starter Clinic" className="accent-[#0284C7] mr-1.5" />
                <span className="font-bold text-[#0F2942]">Starter Clinic (Free)</span>
                <p className="text-[11px] text-slate-600 mt-1">Up to 30 active patient records/month with clinical photo AI
                  analysis.</p>
              </label>
              <label className="p-3.5 rounded-xl border border-slate-200 bg-[#F8FAFC] cursor-pointer">
                <input type="radio" name="saas-plan" defaultValue="Public Hospital Tier" className="accent-[#0284C7] mr-1.5" />
                <span className="font-bold text-[#0F2942]">Public Hospital Tier</span>
                <p className="text-[11px] text-slate-600 mt-1">Zero-cost institutional access for government OPD skin
                  clinics & cancer units.</p>
              </label>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
            <span className="text-[11px] text-slate-500">Each hospital tenant manages its own isolated patient registry and
              clinical imaging.</span>
            <button type="submit" className="touch-target px-6 py-3 rounded-xl bg-[#0284C7] hover:bg-sky-700 text-white font-bold text-xs shadow">
              Complete Registration & Enter Hospital SaaS →
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}
