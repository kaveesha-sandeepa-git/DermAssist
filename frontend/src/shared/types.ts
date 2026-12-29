export type Portal = 'landing' | 'public' | 'register' | 'clinic'
export type ClinicTab = 'patients' | 'capture' | 'compare' | 'referral'
export type Risk = 'HIGH' | 'PENDING' | 'LOW'
export type StatusFilter = Risk | 'ALL'
export type District = 'colombo' | 'kandy' | 'galle' | 'anuradhapura'

export type Patient = {
  id: string
  name: string
  demo: string
  site: string
  risk: Risk
  stage: string
  photoCaptured: boolean
}

export type Question = {
  cat: string
  q: string
  help: string
}
