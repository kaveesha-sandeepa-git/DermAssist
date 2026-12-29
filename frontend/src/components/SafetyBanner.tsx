import { translations } from '../i18n'
import { useAppContext } from '../app/context'

export default function SafetyBanner() {
  const { language } = useAppContext()

  return (
    <div className="bg-[#E0F2FE] border-b border-sky-200 text-[#0F2942] text-xs px-4 py-2 text-center font-medium">
      <span className="inline-block px-2 py-0.5 rounded bg-[#0F2942] text-white text-[10px] font-bold mr-1.5 uppercase">
        Decision Support Only
      </span>
      <span>{translations[language].safetyBanner}</span>
    </div>
  )
}
