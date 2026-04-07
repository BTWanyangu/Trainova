import type { ReactElement } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { useAuth } from './contexts/AuthContext'
import { AuthPage } from './pages/AuthPage'
import { DashboardPage } from './pages/DashboardPage'
import { PlanPage } from './pages/PlanPage'
import { ExercisesPage } from './pages/ExercisesPage'
import { RecommendationsPage } from './pages/RecommendationsPage'
import { ProgressPage } from './pages/ProgressPage'
import { RecoveryPage } from './pages/RecoveryPage'
import { NutritionPage } from './pages/NutritionPage'
import { GearPage } from './pages/GearPage'
import { FormAnalysisPage } from './pages/FormAnalysisPage'
import { ProfilePage } from './pages/ProfilePage'

const Protected = ({ children }: { children: ReactElement }) => {
  const { token } = useAuth()
  return token ? children : <Navigate to="/signin" replace />
}

export const AppRouter = () => (
  <Routes>
    <Route path="/signin" element={<AuthPage />} />
    <Route path="/" element={<Navigate to="/app" replace />} />
    <Route path="/app" element={<Protected><DashboardPage /></Protected>} />
    <Route path="/app/plan" element={<Protected><PlanPage /></Protected>} />
    <Route path="/app/exercises" element={<Protected><ExercisesPage /></Protected>} />
    <Route path="/app/recommendations" element={<Protected><RecommendationsPage /></Protected>} />
    <Route path="/app/progress" element={<Protected><ProgressPage /></Protected>} />
    <Route path="/app/recovery" element={<Protected><RecoveryPage /></Protected>} />
    <Route path="/app/nutrition" element={<Protected><NutritionPage /></Protected>} />
    <Route path="/app/gear" element={<Protected><GearPage /></Protected>} />
    <Route path="/app/form-analysis" element={<Protected><FormAnalysisPage /></Protected>} />
    <Route path="/app/profile" element={<Protected><ProfilePage /></Protected>} />
  </Routes>
)
