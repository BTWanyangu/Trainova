import { Activity, Apple, BarChart3, BrainCircuit, CalendarDays, Dumbbell, Heart, LayoutDashboard, Package, ShieldCheck, User } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const items = [
  { to: '/app', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/app/plan', label: 'My Plan', icon: CalendarDays },
  { to: '/app/exercises', label: 'Exercises', icon: Dumbbell },
  { to: '/app/recommendations', label: 'AI Coach', icon: BrainCircuit },
  { to: '/app/progress', label: 'Progress', icon: BarChart3 },
  { to: '/app/recovery', label: 'Recovery', icon: Heart },
  { to: '/app/nutrition', label: 'Nutrition', icon: Apple },
  { to: '/app/gear', label: 'Gear', icon: Package },
  { to: '/app/form-analysis', label: 'Form Analysis', icon: ShieldCheck },
  { to: '/app/profile', label: 'Profile', icon: User },
]

export const Sidebar = () => (
  <aside className="sticky top-0 h-screen w-64 border-r border-borderSoft bg-[#061021]/90 px-4 py-5 backdrop-blur">
    <div className="mb-8 flex items-center gap-3 px-2">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-accent shadow-glow"><Activity size={22} /></div>
      <div className="text-2xl font-black tracking-tight text-cyan-400">Trainova</div>
    </div>
    <nav className="space-y-2">
      {items.map(({ to, label, icon: Icon }) => (
        <NavLink key={to} to={to} className={({ isActive }) => `flex items-center gap-3 rounded-xl border px-3 py-3 text-sm transition ${isActive ? 'border-emerald-400/25 bg-emerald-400/10 text-emerald-300 shadow-glow' : 'border-transparent text-slate-400 hover:border-borderSoft hover:bg-white/5 hover:text-white'}`}>
          <Icon size={18} />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  </aside>
)
