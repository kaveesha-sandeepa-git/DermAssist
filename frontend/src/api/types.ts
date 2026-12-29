import type { Risk } from '../shared/types'

export type HospitalRegistrationDto = {
  hospitalName: string
  facilityType: string
  district: string
  facilityRegistrationNumber: string
  administratorName: string
  slmcRegistrationNumber: string
  plan: string
}

export type PatientDto = {
  id: string
  name: string
  ageAndSex: string
  district: string
  lesionSite: string
  risk: Risk
  careStage: string
}

export type CreatePatientDto = Omit<PatientDto, 'id' | 'risk' | 'careStage'>

export type LesionAnalysisDto = {
  patientId: string
  lesionId: string
  risk: Risk
  score: number
  modelClass: string
  recommendation: string
}
