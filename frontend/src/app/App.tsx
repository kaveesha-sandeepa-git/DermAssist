import { AppProvider } from './AppProvider'
import { useAppContext } from './context'
import TopNavigation from '../components/TopNavigation'
import SafetyBanner from '../components/SafetyBanner'
import LandingPortal from '../portals/landing/LandingPortal'
import PublicPortal from '../portals/public/PublicPortal'
import HospitalRegistration from '../portals/hospital/HospitalRegistration'
import ClinicWorkspace from '../portals/hospital/ClinicWorkspace'
import NewPatientModal from '../portals/hospital/NewPatientModal'

function AppShell() {
  const { portal } = useAppContext()
  return (
    <div className="min-h-screen flex flex-col">
      <TopNavigation />
      <SafetyBanner />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6">
        {portal === 'landing' && <LandingPortal />}
        {portal === 'public' && <PublicPortal />}
        {portal === 'register' && <HospitalRegistration />}
        {portal === 'clinic' && <ClinicWorkspace />}
      </main>
      {portal === 'clinic' && <NewPatientModal />}
    </div>
  )
}

function App() {
  return <AppProvider><AppShell /></AppProvider>
}

export default App
