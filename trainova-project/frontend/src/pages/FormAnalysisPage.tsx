import { useEffect, useState } from 'react'
import { PlayCircle } from 'lucide-react'
import { AppLayout } from '../layouts/AppLayout'
import { Card, Pill, SectionTitle } from '../components/UI'
import { api } from '../services/api'

type FormAnalysisItem = {
  id: number
  exerciseName: string
  analyzedAt: string
  score: number
  goodNote: string
  improveNote: string
  watchNote: string
}

type FormAnalysisResponse = {
  bestPractices: string[]
  items: FormAnalysisItem[]
}

export const FormAnalysisPage = () => {
  const [data, setData] = useState<FormAnalysisResponse | null>(null)

  useEffect(() => {
    void api.get('/app/form-analysis').then((res) => setData(res.data))
  }, [])

  return (
    <AppLayout>
      <SectionTitle title="Form Analysis" subtitle="Technique reviews, movement notes, and upload guidance for your next clip." />

      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <Card className="rounded-[28px]">
          <h2 className="text-3xl font-black text-white">Best Practices for Recording</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {(data?.bestPractices ?? []).map((tip) => (
              <div key={tip} className="rounded-2xl border border-white/8 bg-white/[0.02] p-4 text-slate-300">{tip}</div>
            ))}
          </div>
          <button className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-emerald-400/20 bg-emerald-400/10 font-semibold text-emerald-300 transition hover:bg-emerald-400/15">
            <PlayCircle size={18} />
            Upload Video Later
          </button>
        </Card>

        <div className="space-y-4">
          {(data?.items ?? []).map((item) => (
            <Card key={item.id} className="rounded-[28px]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-3xl font-black text-white">{item.exerciseName}</div>
                  <div className="mt-2 text-sm text-slate-400">Analyzed {item.analyzedAt}</div>
                </div>
                <Pill tone="accent">{item.score}%</Pill>
              </div>
              <div className="mt-5 space-y-3 text-sm leading-7">
                <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-4"><strong className="text-white">Good:</strong> <span className="text-slate-400">{item.goodNote}</span></div>
                <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-4"><strong className="text-white">Improve:</strong> <span className="text-slate-400">{item.improveNote}</span></div>
                <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-4"><strong className="text-white">Watch:</strong> <span className="text-slate-400">{item.watchNote}</span></div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </AppLayout>
  )
}
