import { SmoothScrollProvider } from './providers/SmoothScrollProvider'
import { Navbar } from './components/layout/Navbar'
import { Hero } from './components/sections/Hero'
import { Philosophy } from './components/sections/Philosophy'
import { ProjectsShowcase } from './components/sections/ProjectsShowcase'
import { SoftwareHubSpotlight } from './components/sections/SoftwareHubSpotlight'
import { GoogleFormsHub } from './components/sections/GoogleFormsHub'
import { Competenze } from './components/sections/Competenze'
import { AiGuides } from './components/sections/AiGuides'
import { Contact } from './components/sections/Contact'
import { Footer } from './components/layout/Footer'

export function App() {
  return (
    <SmoothScrollProvider>
      <div className="relative min-h-screen bg-[#0b0d14] text-[#eef0f5] font-sans selection:bg-blue-600 selection:text-white antialiased overflow-x-hidden">
        {/* Global Navigation */}
        <Navbar />

        {/* Main Content Sections */}
        <main className="relative z-10 flex flex-col">
          <Hero />
          <Philosophy />
          <ProjectsShowcase />
          <SoftwareHubSpotlight />
          <GoogleFormsHub />
          <Competenze />
          <AiGuides />
          <Contact />
        </main>

        {/* Global Footer */}
        <Footer />
      </div>
    </SmoothScrollProvider>
  )
}

export default App
