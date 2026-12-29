import type { District, Patient, Question } from '../../shared/types'

export type { District, Patient, Question } from '../../shared/types'

export const initialPatients: Patient[] = [
  {
    id: 'PT-2026-084',
    name: 'K. M. Bandara',
    demo: '54M • Anuradhapura',
    site: 'Left Dorsal Forearm (#L1)',
    risk: 'HIGH',
    stage: 'Biopsy Scheduled',
    photoCaptured: true,
  },
  {
    id: 'PT-2026-085',
    name: 'R. M. Herath',
    demo: '61M • Kurunegala',
    site: 'Right Cheek / Temple (#L1)',
    risk: 'PENDING',
    stage: 'Registered • Awaiting Photo',
    photoCaptured: false,
  },
  {
    id: 'PT-2026-079',
    name: 'S. W. Perera',
    demo: '63F • Colombo',
    site: 'Nasal Bridge (#L1)',
    risk: 'HIGH',
    stage: 'Referred to Apeksha',
    photoCaptured: true,
  },
  {
    id: 'PT-2026-065',
    name: 'N. G. Silva',
    demo: '39F • Gampaha',
    site: 'Right Shoulder (#L1)',
    risk: 'LOW',
    stage: 'Routine Observation',
    photoCaptured: true,
  },
]

export const questions: Question[] = [
  {
    cat: 'E — Evolution / Recent Change',
    q: 'Has this mole or spot grown larger or changed shape over the last 3 months?',
    help: 'Compare with older photos or ask a family member if the edges look wider.',
  },
  {
    cat: 'B & C — Border & Color Variation',
    q: 'Does the spot have uneven scalloped edges or more than one shade (brown, black, red)?',
    help: 'Benign spots usually have one uniform color and smooth round borders.',
  },
  {
    cat: 'Symptoms — Bleeding or Oozing',
    q: 'Does the spot bleed easily, ooze fluid, crust over, or fail to heal after 3 weeks?',
    help: 'Persistent non-healing sores are a key warning sign for Squamous/Basal Cell lesions.',
  },
]

export const districtClinics: Record<District, { name: string; hours: string; pathway: string }> = {
  colombo: {
    name: 'National Hospital of Sri Lanka (NHSL) — Dermatology Unit',
    hours: 'OPD Skin Clinic: Mon–Sat, 8:00 AM – 12:00 PM',
    pathway: 'Tertiary Oncology Link: Coordinates with Apeksha Hospital, Maharagama only if biopsy confirms malignancy.',
  },
  kandy: {
    name: 'National Hospital Kandy — Dermatology Unit',
    hours: 'OPD Skin Clinic: Mon–Sat, 8:00 AM – 12:00 PM',
    pathway: 'Tertiary Oncology Link: Coordinates with Kandy Oncology Unit & Apeksha Hospital, Maharagama.',
  },
  galle: {
    name: 'Teaching Hospital Karapitiya — Dermatology Clinic',
    hours: 'OPD Skin Clinic: Mon–Sat, 8:00 AM – 12:00 PM',
    pathway: 'Tertiary Oncology Link: Coordinates with Karapitiya Cancer Unit & Apeksha Hospital, Maharagama.',
  },
  anuradhapura: {
    name: 'Teaching Hospital Anuradhapura — Dermatology Clinic',
    hours: 'OPD Skin Clinic: Mon–Fri, 8:00 AM – 12:00 PM',
    pathway: 'Tertiary Oncology Link: Regional biopsy triage first; escalates to Anuradhapura Oncology / Apeksha Hospital if needed.',
  },
}
