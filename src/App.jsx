import { Suspense, lazy } from 'react'
import SmoothScroll from './components/Layout/SmoothScroll'
import CustomCursor from './components/Layout/CustomCursor'
import Navbar from './components/Layout/Navbar'
import Preloader from './components/Layout/Preloader'
import ParticleField from './components/Background/ParticleField'
import Hero from './components/Hero/Hero'
import Chatbot from './components/Chatbot/Chatbot'
import CrisisMode from './components/CrisisMode/CrisisMode'

// Lazy load below-the-fold sections
const About = lazy(() => import('./components/About/About'))
const Projects = lazy(() => import('./components/Projects/Projects'))
const Experience = lazy(() => import('./components/Experience/Experience'))
const Objectives = lazy(() => import('./components/Objectives/Objectives'))
const Contact = lazy(() => import('./components/Contact/Contact'))

function SectionLoader() {
  return (
    <div className="flex items-center justify-center py-32">
      <div className="w-8 h-8 border-2 border-neon/30 border-t-neon rounded-full animate-spin" />
    </div>
  )
}

export default function App() {
  return (
    <>
      <Preloader />
      <SmoothScroll>
        <CustomCursor />
        <Navbar />
        <ParticleField />
        <Chatbot />
        <CrisisMode />

        <main className="relative z-10">
          <Hero />

          <div className="h-px w-full max-w-5xl mx-auto bg-gradient-to-r from-transparent via-neon/10 to-transparent" />

          <Suspense fallback={<SectionLoader />}>
            <About />
          </Suspense>

          <div className="h-px w-full max-w-5xl mx-auto bg-gradient-to-r from-transparent via-neon-purple/10 to-transparent" />

          <Suspense fallback={<SectionLoader />}>
            <Projects />
          </Suspense>

          <div className="h-px w-full max-w-5xl mx-auto bg-gradient-to-r from-transparent via-neon/10 to-transparent" />

          <Suspense fallback={<SectionLoader />}>
            <Experience />
          </Suspense>

          <div className="h-px w-full max-w-5xl mx-auto bg-gradient-to-r from-transparent via-neon-purple/10 to-transparent" />

          <Suspense fallback={<SectionLoader />}>
            <Objectives />
          </Suspense>

          <div className="h-px w-full max-w-5xl mx-auto bg-gradient-to-r from-transparent via-neon/10 to-transparent" />

          <Suspense fallback={<SectionLoader />}>
            <Contact />
          </Suspense>
        </main>
      </SmoothScroll>
    </>
  )
}
