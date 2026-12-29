import { createContext, useContext } from 'react'
import type { Language } from '../i18n'
import type { ClinicTab, District, Patient, Portal, StatusFilter } from '../shared/types'

export type Tenant = {
  hospital: string
  doctor: string
  meta: string
  plan: string
  referralHospital: string
}

export type AppContextValue = {
  portal: Portal
  language: Language
  tenant: Tenant
  mobileStep: string
  currentQuestion: number
  mobileHeatmapOn: boolean
  district: District
  summarySaved: boolean
  clinicTab: ClinicTab
  patientList: Patient[]
  activePatient: Patient
  activePatientId: string
  statusFilter: StatusFilter
  searchQuery: string
  isPatientModalOpen: boolean
  captureRunning: boolean
  captureHeatmapOn: boolean
  clinicHeatmapOn: boolean
  selectedLesion: string
  lensMode: 'dermoscope' | 'macro'
  referralExported: boolean
  filteredPatients: Patient[]
  switchPortal: (portal: Portal) => void
  setLanguage: (language: Language) => void
  languageButtonClass: (language: Language) => string
  goMobileStep: (step: number | 'error') => void
  answerQuestion: () => void
  prevQuestion: () => void
  resetPublicFlow: () => void
  registerHospitalTenant: (event: React.FormEvent<HTMLFormElement>) => void
  addNewPatient: (event: React.FormEvent<HTMLFormElement>) => void
  openPatientForCapture: (patientId: string) => void
  captureAndRunAI: () => void
  updateClinicCard: (event: React.ChangeEvent<HTMLSelectElement>) => void
  setLensModeValue: (mode: 'dermoscope' | 'macro') => void
  setClinicTab: (tab: ClinicTab) => void
  clinicButtonClass: (tab: ClinicTab) => string
  setMobileHeatmapOn: React.Dispatch<React.SetStateAction<boolean>>
  setSummarySaved: React.Dispatch<React.SetStateAction<boolean>>
  setPatientModalOpen: React.Dispatch<React.SetStateAction<boolean>>
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>
  setStatusFilter: React.Dispatch<React.SetStateAction<StatusFilter>>
  setCaptureHeatmapOn: React.Dispatch<React.SetStateAction<boolean>>
  setClinicHeatmapOn: React.Dispatch<React.SetStateAction<boolean>>
  setSelectedLesion: React.Dispatch<React.SetStateAction<string>>
  setReferralExported: React.Dispatch<React.SetStateAction<boolean>>
}

export const AppContext = createContext<AppContextValue | null>(null)

export function useAppContext() {
  const context = useContext(AppContext)
  if (!context) throw new Error('useAppContext must be used inside AppProvider')
  return context
}
