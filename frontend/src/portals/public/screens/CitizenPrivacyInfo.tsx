export default function CitizenPrivacyInfo() {
  return (
    <div className="flex-1 max-w-xl bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-1 rounded bg-teal-50 text-[#0D7377] text-xs font-bold">Standalone B2C Citizen
              App</span>
            <span className="text-xs text-slate-500">No Account • No Cloud Patient Record</span>
          </div>
          <h3 className="text-lg font-bold text-[#0F2942]">Privacy-First Self-Screening for Sri Lankan Citizens</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Portal A is completely independent from the hospital SaaS system. Citizens do not create accounts, enter
            national ID numbers, or transmit personal records to any hospital database—removing privacy fears and
            encouraging early self-checks among outdoor workers and rural communities.
          </p>
          <div className="grid sm:grid-cols-2 gap-3 text-xs pt-1">
            <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200">
              <div className="font-bold text-[#0F2942] mb-1">1. Smartphone Domain AI</div>
              <p className="text-slate-600">Uses EfficientNet-B0 weights trained specifically on consumer smartphone photos
                (PAD-UFES-20) rather than clinical dermoscopes.</p>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200">
              <div className="font-bold text-[#0F2942] mb-1">2. Local Clinic Navigation</div>
              <p className="text-slate-600">Guides users to their district dermatology clinic first, easing fear of
                immediate travel to Apeksha Hospital.</p>
            </div>
          </div>
        </div>
  )
}
