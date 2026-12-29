import { useAppContext } from '../../app/context'
import { translations } from '../../i18n'
import GuidedCapture from './screens/GuidedCapture'
import QualityRecovery from './screens/QualityRecovery'
import ABCDEQuestionnaire from './screens/ABCDEQuestionnaire'
import ScreeningResult from './screens/ScreeningResult'
import DistrictClinicFinder from './screens/DistrictClinicFinder'
import CitizenPrivacyInfo from './screens/CitizenPrivacyInfo'

export default function PublicPortal() {
  const { language, mobileStep, resetPublicFlow } = useAppContext()

  return (
    <section id="view-public">
      <div className="flex flex-col lg:flex-row gap-8 items-start justify-center">

        
        <div className="w-full max-w-[400px] mx-auto lg:mx-0 bg-white rounded-[2rem] border-4 border-[#0F2942] shadow-xl overflow-hidden flex flex-col">
          
          <div className="bg-[#0D7377] text-white px-5 py-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs uppercase tracking-wider text-teal-200 font-semibold">Zero-Login • Private Session
                </div>
                <div className="font-bold text-base" data-i18n="mobHeader">{translations[language].mobHeader}</div>
              </div>
              <button onClick={() => resetPublicFlow()} className="text-xs bg-white/15 hover:bg-white/25 px-2.5 py-1.5 rounded-lg font-medium">
                Restart
              </button>
            </div>
            <div className="grid grid-cols-4 gap-1.5 mt-3">
              <div id="mob-prog-1" className={mobileStep === '1' || mobileStep === 'error' ? 'h-1.5 rounded-full bg-white' : 'h-1.5 rounded-full bg-white/30'}></div>
              <div id="mob-prog-2" className={Number(mobileStep) >= 2 ? 'h-1.5 rounded-full bg-white' : 'h-1.5 rounded-full bg-white/30'}></div>
              <div id="mob-prog-3" className={Number(mobileStep) >= 3 ? 'h-1.5 rounded-full bg-white' : 'h-1.5 rounded-full bg-white/30'}></div>
              <div id="mob-prog-4" className={Number(mobileStep) >= 4 ? 'h-1.5 rounded-full bg-white' : 'h-1.5 rounded-full bg-white/30'}></div>
            </div>
          </div>

          
          <div className="p-5 flex-1 bg-[#F8FAFC] space-y-4">

            
            <GuidedCapture />

            
            <QualityRecovery />

            
            <ABCDEQuestionnaire />

            
            <ScreeningResult />

            
            <DistrictClinicFinder />

          </div>
        </div>

        
        <CitizenPrivacyInfo />

      </div>
    </section>
  )
}
