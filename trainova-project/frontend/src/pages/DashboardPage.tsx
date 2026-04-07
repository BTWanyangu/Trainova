import { useEffect, useState } from 'react'
import { BrainCircuit, CalendarDays, Sparkles, Target } from 'lucide-react'
import { AppLayout } from '../layouts/AppLayout'
import { Button, Card, SectionTitle, StatCard } from '../components/UI'
import { api } from '../services/api'

type DashboardCard = {
  title: string
  value: string
  subtitle: string
  tag?: string | null
}

type DashboardData = {
  welcomeMessage: string
  cards: DashboardCard[]
  todayWorkout: {
    title: string
    items: { name: string; sets: number; reps: string }[]
  }
  coachPreview: { title: string; body: string }[]
}

export const DashboardPage = () => {
  const [data, setData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        setLoading(true)
        setError('')
        const res = await api.get('/app/dashboard')
        setData(res.data)
      } catch (err: any) {
        console.error('Dashboard load error:', err?.response?.data || err)
        setError(err?.response?.data?.detail || 'Failed to load dashboard')
      } finally {
        setLoading(false)
      }
    }

    void loadDashboard()
  }, [])

  return (
    <AppLayout>
      <SectionTitle
        title="Welcome back! 👋"
        subtitle={loading ? 'Loading your dashboard...' : data?.welcomeMessage ?? 'Your dashboard is ready.'}
        action={<Button className="h-11 px-5">Today&apos;s Workout</Button>}
      />

      {error ? (
        <div className="rounded-2xl border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-300">
          {error}
        </div>
      ) : null}

      <div className="grid gap-5 xl:grid-cols-4">
        {(data?.cards ?? []).map((card) => (
          <StatCard
            key={card.title}
            title={card.title}
            value={card.value}
            subtitle={card.subtitle}
            tag={card.tag ?? undefined}
          />
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.3fr_0.8fr]">
        <Card className="overflow-hidden rounded-[28px] p-0">
          <div className="flex items-center justify-between border-b border-white/6 px-6 py-5">
            <div className="flex items-start gap-3">
              <div className="mt-1 flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-400/10 text-emerald-300">
                <CalendarDays size={20} />
              </div>
              <div>
                <div className="text-[2rem] font-black leading-none text-white">Today&apos;s Workout</div>
                <p className="mt-2 text-slate-400">{data?.todayWorkout.title ?? 'Loading workout...'}</p>
              </div>
            </div>
            <Button className="h-11 px-5">Start Workout</Button>
          </div>

          <div className="space-y-3 p-5">
            {loading ? (
              <div className="rounded-2xl border border-white/7 bg-white/[0.02] px-5 py-4 text-slate-400">
                Loading workout...
              </div>
            ) : data?.todayWorkout.items?.length ? (
              data.todayWorkout.items.map((item, index) => (
                <div
                  key={`${item.name}-${index}`}
                  className="flex items-center gap-4 rounded-2xl border border-white/7 bg-white/[0.02] px-5 py-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-emerald-400/10 text-sm font-bold text-emerald-300">
                    {index + 1}
                  </div>
                  <div>
                    <div className="text-xl font-bold text-slate-100">{item.name}</div>
                    <div className="mt-1 text-slate-400">
                      {item.sets} × {item.reps}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-2xl border border-white/7 bg-white/[0.02] px-5 py-4 text-slate-400">
                No workout scheduled yet.
              </div>
            )}
          </div>
        </Card>

        <Card className="rounded-[28px]">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-400/10 text-emerald-300">
              <BrainCircuit size={20} />
            </div>
            <div>
              <h2 className="text-3xl font-black text-white">Coach Preview</h2>
              <p className="text-slate-400">Insights based on your real activity and recovery data</p>
            </div>
          </div>

          <div className="space-y-4">
            {(data?.coachPreview ?? []).map((item, index) => (
              <div key={`${item.title}-${index}`} className="rounded-2xl border border-white/7 bg-white/[0.02] p-4">
                <div className="mb-2 flex items-center gap-2 text-sm text-emerald-300">
                  {index === 0 ? <Sparkles size={16} /> : <Target size={16} />}
                  Suggestion {index + 1}
                </div>
                <div className="text-xl font-bold text-white">{item.title}</div>
                <p className="mt-2 text-sm leading-7 text-slate-400">{item.body}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </AppLayout>
  )
}