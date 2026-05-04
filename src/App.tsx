import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Toaster } from 'sonner'
import { VerificationWorkbench } from './pages/VerificationWorkbench'

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/verification" replace />} />
        <Route path="/verification" element={<VerificationWorkbench />} />
      </Routes>
      <Toaster richColors position="top-right" />
    </HashRouter>
  )
}
