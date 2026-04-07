import { useEffect, useState } from 'react'
import { AppLayout } from '../layouts/AppLayout'
import { Card, Pill, SectionTitle } from '../components/UI'
import { api } from '../services/api'

type NutritionResponse = {
  macros: { title: string; value: string; progress: number }[]
  phase: string
  tips: { title: string; body: string }[]
}

export const NutritionPage = () => {
  const [data, setData] = useState<NutritionResponse | null>(null)

  useEffect(() => {
    void api.get('/app/nutrition').then((res) => setData(res.data))
  }, [])

  return (
    <AppLayout>
      <SectionTitle title="Nutrition" subtitle="Macro targets and fueling reminders for your current training phase." />

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {(data?.macros ?? []).map((item) => (
          <Card key={item.title} className="rounded-[28px]">
            <div className="flex items-center justify-between">
              <div className="text-xl font-bold text-white">{item.title}</div>
              <Pill tone="accent">{item.progress}%</Pill>
            </div>
            <div className="mt-3 text-3xl font-black text-slate-100">{item.value}</div>
            <div className="mt-5 h-3 overflow-hidden rounded-full bg-white/6">
              <div className="h-full rounded-full bg-gradient-to-r from-emerald-300 to-emerald-500" style={{ width: `${item.progress}%` }} />
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_1fr]">
        <Card className="rounded-[28px]">
          <div className="mb-4"><Pill tone="accent">{data?.phase ?? 'Bulking Phase'}</Pill></div>
          <h2 className="text-4xl font-black text-white">Daily Strategy</h2>
          <p className="mt-4 text-base leading-8 text-slate-400">
            Keep protein high, support performance with quality carbs, and maintain a slight caloric surplus while monitoring body weight weekly.
          </p>
          <div className="mt-6 space-y-4">
            {(data?.tips ?? []).slice(0, 2).map((tip) => (
              <div key={tip.title} className="rounded-2xl border border-white/8 bg-white/[0.02] p-4">
                <div className="text-xl font-bold text-white">{tip.title}</div>
                <div className="mt-2 text-sm leading-7 text-slate-400">{tip.body}</div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="rounded-[28px]">
          <h2 className="text-4xl font-black text-white">Nutrition Tips</h2>
          <div className="mt-5 space-y-4">
            {(data?.tips ?? []).slice(2).map((tip) => (
              <div key={tip.title} className="rounded-2xl border border-white/8 bg-white/[0.02] p-4">
                <div className="text-xl font-bold text-white">{tip.title}</div>
                <div className="mt-2 text-sm leading-7 text-slate-400">{tip.body}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </AppLayout>
  )
}
