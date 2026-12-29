import { useAppContext } from '../../../app/context'

export default function PatientRegistry() {
  const {
    clinicTab, patientList, filteredPatients, searchQuery, setSearchQuery, statusFilter, setStatusFilter,
    setPatientModalOpen, openPatientForCapture,
  } = useAppContext()

  return (
    <div id="clinic-panel-patients" className={clinicTab === 'patients' ? 'space-y-5' : 'hidden space-y-5'}>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <h2 className="text-lg font-bold text-[#0F2942]">Step 1: Hospital Skin Cancer & Lesion Patient Registry</h2>
                <p className="text-xs text-slate-600">Register patients visiting your hospital, then capture clinical lesion
                  photos to trigger AI screening and longitudinal tracking.</p>
              </div>
              <button onClick={() => setPatientModalOpen(true)} className="px-4 py-2.5 rounded-xl bg-[#0284C7] hover:bg-sky-700 text-white text-xs font-bold shadow">
                + Register New Patient
              </button>
            </div>

            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm">
                <div className="text-slate-500">Registered Patients</div>
                <div className="text-xl font-bold text-[#0F2942] mt-0.5" id="kpi-total-pts">{patientList.length}</div>
              </div>
              <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm">
                <div className="text-slate-500">Awaiting Clinical Photo</div>
                <div className="text-xl font-bold text-[#0284C7] mt-0.5" id="kpi-pending-pts">{patientList.filter((patient) => patient.risk === 'PENDING').length}</div>
              </div>
              <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm">
                <div className="text-slate-500">AI Flagged: High Concern</div>
                <div className="text-xl font-bold text-[#DC2626] mt-0.5" id="kpi-high-pts">{patientList.filter((patient) => patient.risk === 'HIGH').length}</div>
              </div>
              <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm">
                <div className="text-slate-500">Referred to Apeksha</div>
                <div className="text-xl font-bold text-[#0D7377] mt-0.5">1</div>
              </div>
            </div>

            
            <div className="flex flex-wrap gap-3 items-center justify-between">
              <input type="text" id="patient-search" value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search by Patient ID, Name, or District..." className="w-full sm:w-72 rounded-xl border border-slate-300 px-3.5 py-2 text-xs bg-white" />
              <div className="flex flex-wrap gap-1.5 text-xs">
                <button onClick={() => setStatusFilter('ALL')} className={`px-3 py-1.5 rounded-lg font-semibold ${statusFilter === 'ALL' ? 'bg-[#0F2942] text-white' : 'bg-white border border-slate-300 text-slate-700'}`}>All Patients</button>
                <button onClick={() => setStatusFilter('PENDING')} className={`px-3 py-1.5 rounded-lg font-semibold ${statusFilter === 'PENDING' ? 'bg-[#0F2942] text-white' : 'bg-white border border-slate-300 text-slate-700'}`}>Awaiting
                  Photo</button>
                <button onClick={() => setStatusFilter('HIGH')} className={`px-3 py-1.5 rounded-lg font-semibold ${statusFilter === 'HIGH' ? 'bg-[#0F2942] text-white' : 'bg-white border border-slate-300 text-slate-700'}`}>High
                  Concern</button>
              </div>
            </div>

            
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#0F2942] text-white">
                    <th className="py-3 px-4">Patient ID</th>
                    <th className="py-3 px-4">Patient & Demographics</th>
                    <th className="py-3 px-4">Anatomical Lesion Site</th>
                    <th className="py-3 px-4">AI Screening Status</th>
                    <th className="py-3 px-4">Clinical Care Stage</th>
                    <th className="py-3 px-4 text-right">Next Clinical Action</th>
                  </tr>
                </thead>
                <tbody id="patient-table-body" className="divide-y divide-slate-200">
                  {filteredPatients.map((patient) => (
                    <tr key={patient.id} className="hover:bg-sky-50/50 transition">
                      <td className="py-3 px-4 font-bold text-[#0F2942]">{patient.id}</td>
                      <td className="py-3 px-4"><div className="font-semibold text-slate-800">{patient.name}</div><div className="text-[11px] text-slate-500">{patient.demo}</div></td>
                      <td className="py-3 px-4 font-medium text-slate-700">{patient.site}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${patient.risk === 'HIGH' ? 'bg-red-100 text-[#DC2626]' : patient.risk === 'PENDING' ? 'bg-sky-100 text-[#0284C7]' : 'bg-emerald-100 text-emerald-800'}`}>
                          {patient.risk === 'HIGH' ? '▲ HIGH CONCERN' : patient.risk === 'PENDING' ? '📷 NO PHOTO YET' : '● LOW CONCERN'}
                        </span>
                      </td>
                      <td className="py-3 px-4"><span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-medium">{patient.stage}</span></td>
                      <td className="py-3 px-4 text-right">
                        <button onClick={() => openPatientForCapture(patient.id)} className={`px-3 py-1.5 rounded-lg text-white text-[11px] ${patient.risk === 'PENDING' ? 'bg-[#0284C7] hover:bg-sky-700' : 'bg-[#0F2942] hover:bg-slate-800'}`}>
                          {patient.risk === 'PENDING' ? 'Take Photo & Run AI →' : 'Inspect Case →'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
  )
}
