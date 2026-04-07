import type { ReactNode } from 'react'
import { Sidebar } from '../components/Sidebar'
import { useAuth } from '../contexts/AuthContext'
import { Button } from '../components/UI'
import { useNavigate } from 'react-router-dom'

export const AppLayout = ({ children }: { children: ReactNode }) => {
  const { signOut } = useAuth()
  const navigate = useNavigate()

  return (
    <div className="flex min-h-screen bg-page text-slate-100">
      <Sidebar />
      <main className="flex-1 px-6 py-6 md:px-10">
        <div className="mb-6 flex justify-end">
          <Button className="bg-white px-4 py-2 text-sm text-slate-900" onClick={() => { signOut(); navigate('/signin') }}>Sign out</Button>
        </div>
        {children}
      </main>
    </div>
  )
}
