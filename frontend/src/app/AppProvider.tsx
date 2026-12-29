import { useState, type ChangeEvent, type FormEvent, type PropsWithChildren } from 'react'
import { AppContext, type AppContextValue, type Tenant } from './context'
import { initialPatients, questions } from '../features/prototype/data'
import type { Language } from '../i18n'
import type { ClinicTab, District, Patient, Portal, StatusFilter } from '../shared/types'

const initialTenant: Tenant = {
  hospital: 'Dermatology Unit — NHSL',
  doctor: 'Dr. N. Jayawardena (SLMC #28419)',
  meta: 'Colombo District • Verified Tenant',
  plan: 'SAAS • CLINIC PRO',
  referralHospital: 'Dermatology Unit — NHSL',
}

export function AppProvider({ children }: PropsWithChildren) {
  const [portal, setPortal] = useState<Portal>('landing')
  const [language, setLanguage] = useState<Language>('en')
  const [mobileStep, setMobileStep] = useState('1')
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [mobileHeatmapOn, setMobileHeatmapOn] = useState(true)
  const [district, setDistrict] = useState<District>('colombo')
  const [summarySaved, setSummarySaved] = useState(false)
  const [clinicTab, setClinicTab] = useState<ClinicTab>('patients')
  const [patientList, setPatientList] = useState<Patient[]>(initialPatients)
  const [activePatientId, setActivePatientId] = useState('PT-2026-084')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('ALL')
  const [searchQuery, setSearchQuery] = useState('')
  const [isPatientModalOpen, setPatientModalOpen] = useState(false)
  const [tenant, setTenant] = useState<Tenant>(initialTenant)
  const [captureRunning, setCaptureRunning] = useState(false)
  const [captureHeatmapOn, setCaptureHeatmapOn] = useState(true)
  const [clinicHeatmapOn, setClinicHeatmapOn] = useState(true)
  const [selectedLesion, setSelectedLesion] = useState('L1')
  const [lensMode, setLensMode] = useState<'dermoscope' | 'macro'>('dermoscope')
  const [referralExported, setReferralExported] = useState(false)
  const activePatient = patientList.find((patient) => patient.id === activePatientId) ?? patientList[0]
  const filteredPatients = patientList.filter((patient) => {
    const matchesStatus = statusFilter === 'ALL' || patient.risk === statusFilter
    const matchesSearch = `${patient.id} ${patient.name} ${patient.demo}`.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesStatus && matchesSearch
  })

  function switchPortal(nextPortal: Portal) {
    setPortal(nextPortal)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  function goMobileStep(step: number | 'error') {
    setMobileStep(String(step))
    if (step === 2) setCurrentQuestion(0)
  }
  function answerQuestion() {
    if (currentQuestion < questions.length - 1) setCurrentQuestion((current) => current + 1)
    else goMobileStep(3)
  }
  function prevQuestion() {
    if (currentQuestion > 0) setCurrentQuestion((current) => current - 1)
    else goMobileStep(1)
  }
  function resetPublicFlow() {
    setCurrentQuestion(0)
    goMobileStep(1)
  }
  function registerHospitalTenant(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const hospital = String(form.get('hospitalName'))
    const hospitalDistrict = String(form.get('hospitalDistrict'))
    const doctor = String(form.get('doctorName'))
    const slmc = String(form.get('slmc'))
    const plan = String(form.get('saas-plan'))
    setTenant({
      hospital,
      doctor: `${doctor} (${slmc})`,
      meta: `${hospitalDistrict} District • Verified Tenant`,
      plan: `SAAS • ${plan.toUpperCase()}`,
      referralHospital: `${hospital} (${hospitalDistrict})`,
    })
    setClinicTab('patients')
    switchPortal('clinic')
  }
  function addNewPatient(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const patient: Patient = {
      id: `PT-2026-0${86 + patientList.length}`,
      name: String(form.get('patientName')),
      demo: `${String(form.get('patientAge'))} • ${String(form.get('patientDistrict'))}`,
      site: String(form.get('patientSite')),
      risk: 'PENDING',
      stage: 'Registered • Awaiting Photo',
      photoCaptured: false,
    }
    setPatientList((patients) => [patient, ...patients])
    setPatientModalOpen(false)
    setActivePatientId(patient.id)
    setClinicTab('capture')
  }
  function openPatientForCapture(patientId: string) {
    setActivePatientId(patientId)
    setClinicTab('capture')
  }
  function captureAndRunAI() {
    if (captureRunning) return
    setCaptureRunning(true)
    window.setTimeout(() => {
      setPatientList((patients) => patients.map((patient) => patient.id === activePatientId
        ? { ...patient, photoCaptured: true, risk: 'HIGH', stage: 'AI Screened • Biopsy Due' }
        : patient))
      setCaptureRunning(false)
    }, 650)
  }
  function updateClinicCard(event: ChangeEvent<HTMLSelectElement>) {
    setDistrict(event.target.value as District)
  }
  function setLensModeValue(mode: 'dermoscope' | 'macro') {
    setLensMode(mode)
  }
  function languageButtonClass(value: Language) {
    return value === language
      ? 'px-2.5 py-1 rounded text-xs font-semibold bg-[#0284C7] text-white'
      : 'px-2.5 py-1 rounded text-xs font-semibold text-slate-200 hover:text-white'
  }
  function clinicButtonClass(value: ClinicTab) {
    return value === clinicTab
      ? 'w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold bg-[#0284C7] text-white transition'
      : 'w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-200 hover:bg-white/10 transition'
  }

  const value: AppContextValue = {
    portal,
    language,
    tenant,
    mobileStep,
    currentQuestion,
    mobileHeatmapOn,
    district,
    summarySaved,
    clinicTab,
    patientList,
    activePatient,
    activePatientId,
    statusFilter,
    searchQuery,
    isPatientModalOpen,
    captureRunning,
    captureHeatmapOn,
    clinicHeatmapOn,
    selectedLesion,
    lensMode,
    referralExported,
    filteredPatients,
    switchPortal,
    setLanguage,
    languageButtonClass,
    goMobileStep,
    answerQuestion,
    prevQuestion,
    resetPublicFlow,
    registerHospitalTenant,
    addNewPatient,
    openPatientForCapture,
    captureAndRunAI,
    updateClinicCard,
    setLensModeValue,
    setClinicTab,
    clinicButtonClass,
    setMobileHeatmapOn,
    setSummarySaved,
    setPatientModalOpen,
    setSearchQuery,
    setStatusFilter,
    setCaptureHeatmapOn,
    setClinicHeatmapOn,
    setSelectedLesion,
    setReferralExported,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
