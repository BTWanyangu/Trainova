import { useEffect, useMemo, useState } from 'react'
import { CalendarRange, CheckCircle2, Dumbbell, Flame } from 'lucide-react'
import { AppLayout } from '../layouts/AppLayout'
import { Card, Pill, SectionTitle } from '../components/UI'
import { api } from '../services/api'

type PlanItem = {
  id: number
  exerciseName: string
  bodyPart: string
  sets: number
  reps: string
  rest: string
  note: string
}

type PlanResponse = {
  program: {
    name: string
    frequency: string
    focus: string
    duration: string
    weeklyCompleted: string
    totalVolume: string
    avgDuration: string
    tip: string
  }
  schedule: Record<string, PlanItem[]>
}

const days = [
  ['Mon', 'Monday'],
  ['Tue', 'Tuesday'],
  ['Wed', 'Wednesday'],
  ['Thu', 'Thursday'],
  ['Fri', 'Friday'],
  ['Sat', 'Saturday'],
  ['Sun', 'Sunday'],
] as const

export const PlanPage = () => {
  const [data, setData] = useState<PlanResponse | null>(null)
  const [activeDay, setActiveDay] = useState('Mon')

  useEffect(() => {
    void api.get('/app/plan').then((res) => setData(res.data))
  }, [])

  const currentItems = useMemo(() => data?.schedule[activeDay] ?? [], [activeDay, data])

  return (
    <AppLayout>
      <SectionTitle title="My Plan" subtitle="Your current hypertrophy split and weekly training structure." />

      <div className="mb-5 flex flex-wrap gap-3">
        {days.map(([code, label]) => (
          <button
            key={code}
            onClick={() => setActiveDay(code)}
            className={`rounded-2xl border px-4 py-3 text-sm font-semibold transition ${activeDay === code ? 'border-emerald-400/25 bg-emerald-400/10 text-emerald-300 shadow-glow' : 'border-white/8 bg-white/[0.02] text-slate-400 hover:text-white'}`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">
        <Card className="rounded-[28px] p-5">
          <div className="mb-5 flex items-center gap-3 border-b border-white/6 pb-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-400/10 text-emerald-300">
              <Dumbbell size={22} />
            </div>
            <div>
              <h2 className="text-3xl font-black text-white">{days.find((d) => d[0] === activeDay)?.[1]} Session</h2>
              <p className="text-slate-400">Push-focused hypertrophy block</p>
            </div>
          </div>

          <div className="space-y-4">
            {currentItems.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-white/10 p-6 text-slate-400">Rest day or no workout assigned yet.</div>
            ) : currentItems.map((item, index) => (
              <div key={item.id} className={`rounded-[24px] border p-5 ${index === 3 ? 'border-emerald-400/30 bg-emerald-400/[0.03]' : 'border-white/8 bg-white/[0.02]'}`}>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-emerald-400/10 font-bold text-emerald-300">{index + 1}</div>
                    <div>
                      <div className="text-[1.75rem] font-black leading-none text-white">{item.exerciseName}</div>
                      <div className="mt-2 text-slate-400">{item.bodyPart}</div>
                      <div className="mt-3 flex flex-wrap gap-5 text-sm text-slate-300">
                        <span>Sets: <b>{item.sets}</b></span>
                        <span>Reps: <b>{item.reps}</b></span>
                        <span>Rest: <b>{item.rest}</b></span>
                      </div>
                      {item.note ? <div className="mt-3 text-sm text-slate-500">💡 {item.note}</div> : null}
                    </div>
                  </div>
                  <CheckCircle2 className="mt-1 text-slate-400" size={18} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <div className="space-y-5">
          <Card className="rounded-[28px]">
            <div className="mb-4 flex items-center gap-3">
              <CalendarRange className="text-emerald-300" size={20} />
              <h3 className="text-2xl font-black text-white">Program</h3>
            </div>
            <div className="space-y-4 text-sm">
              <div>
                <div className="text-slate-500">Current Split</div>
                <div className="text-xl font-bold text-white">{data?.program.name}</div>
              </div>
              <div>
                <div className="text-slate-500">Frequency</div>
                <div className="text-xl font-bold text-white">{data?.program.frequency}</div>
              </div>
              <div>
                <div className="text-slate-500">Focus</div>
                <div className="text-xl font-bold text-white">{data?.program.focus}</div>
              </div>
              <div>
                <div className="text-slate-500">Duration</div>
                <div className="text-xl font-bold text-white">{data?.program.duration}</div>
              </div>
              <button className="mt-3 h-11 w-full rounded-xl border border-white/8 bg-white/[0.02] text-slate-200 transition hover:bg-white/[0.04]">Change Program</button>
            </div>
          </Card>

          <Card className="rounded-[28px]">
            <h3 className="text-2xl font-black text-white">This Week</h3>
            <div className="mt-5 space-y-4 text-sm">
              <div className="flex justify-between text-slate-300"><span>Workouts Completed</span><strong>{data?.program.weeklyCompleted}</strong></div>
              <div className="flex justify-between text-slate-300"><span>Total Volume</span><strong>{data?.program.totalVolume}</strong></div>
              <div className="flex justify-between text-slate-300"><span>Avg Duration</span><strong>{data?.program.avgDuration}</strong></div>
            </div>
          </Card>

          <Card className="rounded-[28px]">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-400/10 text-emerald-300">
              <Flame size={20} />
            </div>
            <h3 className="text-2xl font-black text-white">Progression Tip</h3>
            <p className="mt-3 leading-7 text-slate-400">{data?.program.tip}</p>
            <div className="mt-4"><Pill tone="accent">Coach Recommendation</Pill></div>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}
