import { lazy, Suspense, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/cormorant-garamond/500-italic.css'
import '@fontsource/cormorant-garamond/500.css'
import '@fontsource/manrope/400.css'
import '@fontsource/manrope/600.css'
import './styles.css'
import GardenEntry from './ui/GardenEntry'

const App = lazy(() => import('./App'))
const visitorNameKey = 'her-garden:visitor-name'
const isExport = import.meta.env.MODE === 'single'
  || (import.meta.env.DEV && new URLSearchParams(window.location.search).has('render'))

function getVisitorName() {
  try {
    return sessionStorage.getItem(visitorNameKey)?.trim() || null
  } catch {
    return null
  }
}

function GardenExperience() {
  const [visitorName, setVisitorName] = useState(getVisitorName)

  function openGarden(name) {
    setVisitorName(name)
    try {
      sessionStorage.setItem(visitorNameKey, name)
    } catch {
      // The garden can still open when browser storage is disabled.
    }
  }

  if (!isExport && visitorName === null) return <GardenEntry onEnter={openGarden} />

  return (
    <Suspense fallback={isExport ? null : <div className="garden-entry-loading" role="status">Opening the garden…</div>}>
      <App visitorName={isExport ? null : visitorName} />
    </Suspense>
  )
}

createRoot(document.getElementById('root')).render(<GardenExperience />)
