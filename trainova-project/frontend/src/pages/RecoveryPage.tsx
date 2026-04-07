import { useEffect, useState } from 'react'
import { HeartPulse, MoonStar, Waves } from 'lucide-react'
import { AppLayout } from '../layouts/AppLayout'
import { Card, SectionTitle } from '../components/UI'
import { api } from '../services/api'

type RecoveryResponse = {
  checkin: { soreness: number; sleep: number }
  tips: { title: string; body: string }[]
  history: { day: string; sleep: string; soreness: number }[]
}

export const RecoveryPage = () => {
  const [data, setData] = useState<RecoveryResponse | null>(null)

  useEffect(() => {
    void api.get('/app/recovery').then((res) => setData(res.data))
  }, [])

  return (
    <AppLayout>
      <SectionTitle title="Recovery" subtitle="Daily readiness, sleep quality, and soreness management." />

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <Card className="rounded-[28px]">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-400/10 text-emerald-300"><HeartPulse size={22} /></div>
          <div className="text-4xl font-black text-white">{data?.checkin.soreness ?? 0}/10</div>
          <div className="mt-2 text-xl font-bold text-slate-200">Soreness</div>
          <p className="mt-2 text-slate-400">Moderate soreness reported from recent sessions.</p>
        </Card>
        <Card className="rounded-[28px]">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-400/10 text-emerald-300"><MoonStar size={22} /></div>
          <div className="text-4xl font-black text-white">{data?.checkin.sleep ?? 0}h</div>
          <div className="mt-2 text-xl font-bold text-slate-200">Sleep</div>
          <p className="mt-2 text-slate-400">Aim to push this closer to 7–9 hours nightly.</p>
        </Card>
        <Card className="rounded-[28px]">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-400/10 text-emerald-300"><Waves size={22} /></div>
          <div className="text-4xl font-black text-white">Good</div>
          <div className="mt-2 text-xl font-bold text-slate-200">Readiness</div>
          <p className="mt-2 text-slate-400">Your current recovery trend suggests you can train today.</p>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
        <Card className="rounded-[28px]">
          <h2 className="text-3xl font-black text-white">Recovery Tips</h2>
          <div className="mt-5 space-y-4">
            {(data?.tips ?? []).map((tip) => (
              <div key={tip.title} className="rounded-2xl border border-white/8 bg-white/[0.02] p-4">
                <div className="text-xl font-bold text-white">{tip.title}</div>
                <div className="mt-2 text-sm leading-7 text-slate-400">{tip.body}</div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="rounded-[28px]">
          <h2 className="text-3xl font-black text-white">Recovery History</h2>
          <div className="mt-5 overflow-hidden rounded-2xl border border-white/8">
            <table className="w-full border-collapse text-left">
              <thead className="bg-white/[0.03] text-sm text-slate-400">
                <tr>
                  <th className="px-4 py-3 font-medium">Day</th>
                  <th className="px-4 py-3 font-medium">Sleep</th>
                  <th className="px-4 py-3 font-medium">Soreness</th>
                </tr>
              </thead>
              <tbody>
                {(data?.history ?? []).map((row) => (
                  <tr key={row.day} className="border-t border-white/6 text-slate-200">
                    <td className="px-4 py-3">{row.day}</td>
                    <td className="px-4 py-3">{row.sleep}</td>
                    <td className="px-4 py-3">{row.soreness}/10</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </AppLayout>
  )
}
