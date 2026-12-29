import { useAppContext } from '../../app/context'

export default function NewPatientModal() {
  const { isPatientModalOpen, setPatientModalOpen, addNewPatient } = useAppContext()

  return (
    <div id="modal-new-patient" className={isPatientModalOpen ? 'fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4' : 'hidden'}>
    <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full p-6 shadow-2xl space-y-4 text-xs">
      <div className="flex justify-between items-center border-b border-slate-200 pb-3">
        <h3 className="font-bold text-base text-[#0F2942]">Register New Hospital Patient</h3>
        <button onClick={() => setPatientModalOpen(false)} className="text-slate-400 hover:text-slate-700 font-bold text-base">✕</button>
      </div>
      <p className="text-slate-600">Enroll the patient into your hospital registry first. Once registered, you will be taken
        directly to the Clinical Imaging Station to take a lesion photo and run the AI service.</p>
      <form onSubmit={addNewPatient} className="space-y-3">
        <div>
          <label className="block font-bold text-[#0F2942] mb-1">Patient Full Name / Initials *</label>
          <input type="text" id="np-name" name="patientName" required placeholder="e.g., R. M. Herath" className="w-full touch-target rounded-xl border border-slate-300 px-3" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block font-bold text-[#0F2942] mb-1">Age & Sex *</label>
            <input type="text" id="np-age" name="patientAge" required defaultValue="61M" className="w-full touch-target rounded-xl border border-slate-300 px-3" />
          </div>
          <div>
            <label className="block font-bold text-[#0F2942] mb-1">District *</label>
            <input type="text" id="np-dist" name="patientDistrict" required defaultValue="Kurunegala" className="w-full touch-target rounded-xl border border-slate-300 px-3" />
          </div>
        </div>
        <div>
          <label className="block font-bold text-[#0F2942] mb-1">Primary Lesion Anatomical Site *</label>
          <input type="text" id="np-site" name="patientSite" required defaultValue="Right Cheek / Temple (#L1)" className="w-full touch-target rounded-xl border border-slate-300 px-3" />
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <button type="button" onClick={() => setPatientModalOpen(false)} className="px-4 py-2.5 rounded-xl border border-slate-300 font-semibold">Cancel</button>
          <button type="submit" className="px-4 py-2.5 rounded-xl bg-[#0284C7] text-white font-bold">Register & Proceed to
            Photo Capture →</button>
        </div>
      </form>
    </div>
  </div>
  )
}
