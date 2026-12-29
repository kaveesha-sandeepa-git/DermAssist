import { useAppContext } from '../../app/context'
import PatientRegistry from './components/PatientRegistry'
import CapturePanel from './components/CapturePanel'
import ComparisonPanel from './components/ComparisonPanel'
import ReferralPanel from './components/ReferralPanel'

export default function ClinicWorkspace() {
  const { tenant, switchPortal, setClinicTab, clinicButtonClass, activePatient } = useAppContext()

  return (
    <section id="view-clinic">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col md:flex-row min-h-[660px]">

        
        <aside className="w-full md:w-64 bg-[#0F2942] text-white p-5 flex flex-col justify-between">
          <div className="space-y-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-wider text-sky-300 font-bold" id="tenant-plan-badge">{tenant.plan}</span>
                <button onClick={() => switchPortal('register')} className="text-[10px] underline text-teal-300 hover:text-white">Register / Switch</button>
              </div>
              <div className="font-bold text-base mt-1 leading-snug" id="tenant-hosp-title">{tenant.hospital}</div>
              <div className="text-xs text-slate-300 mt-0.5" id="tenant-doc-subtitle">{tenant.doctor}</div>
              <div className="text-[11px] text-teal-300 mt-0.5" id="tenant-hosp-meta">{tenant.meta}</div>
            </div>

            
            <div className="space-y-1.5">
              <button onClick={() => setClinicTab('patients')} id="ctab-patients" className={clinicButtonClass('patients')}>
                1. Hospital Patient Registry
              </button>
              <button onClick={() => setClinicTab('capture')} id="ctab-capture" className={clinicButtonClass('capture')}>
                2. Capture Photo & Run AI
              </button>
              <button onClick={() => setClinicTab('compare')} id="ctab-compare" className={clinicButtonClass('compare')}>
                3. Longitudinal Comparison
              </button>
              <button onClick={() => setClinicTab('referral')} id="ctab-referral" className={clinicButtonClass('referral')}>
                4. XAI & Apeksha Referral
              </button>
            </div>

            
            <div className="p-3.5 rounded-xl bg-[#183B5C] border border-slate-600/50 text-xs space-y-1.5">
              <div className="text-sky-300 font-bold uppercase text-[10px]">Active Patient Record</div>
              <div className="font-bold text-sm" id="sidebar-pt-id">{activePatient.id}</div>
              <div className="text-slate-300" id="sidebar-pt-demo">{`${activePatient.name} • ${activePatient.demo}`}</div>
              <div className="pt-1">
                <span id="sidebar-pt-status" className="px-2 py-0.5 rounded bg-red-500/20 text-red-200 border border-red-400/40 text-[10px] font-bold">{`${activePatient.risk} • ${activePatient.stage}`}</span>
              </div>
            </div>
          </div>

          <div className="text-[11px] text-slate-400 pt-5 border-t border-slate-700/70">
            Hospital-Captured Imaging • ISIC AI Engine
          </div>
        </aside>

        
        <div className="flex-1 p-6 bg-[#F8FAFC] space-y-6">

          
          <PatientRegistry />

          
          <CapturePanel />

          
          <ComparisonPanel />

          
          <ReferralPanel />

        </div>
      </div>
    </section>
  )
}
