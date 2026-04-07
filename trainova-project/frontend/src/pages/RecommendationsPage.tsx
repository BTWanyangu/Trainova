import { useEffect, useState } from 'react'
import { AppLayout } from '../layouts/AppLayout'
import { Button, Card, Pill, SectionTitle } from '../components/UI'
import { api } from '../services/api'

type Recommendation = {
  id: number
  title: string
  body: string
  category: string
  actionLabel: string
}

export const RecommendationsPage = () => {
  const [items, setItems] = useState<Recommendation[]>([])

  useEffect(() => {
    void api.get('/app/recommendations').then((res) => setItems(res.data))
  }, [])

  return (
    <AppLayout>
      <SectionTitle title="AI Coach" subtitle="Smart training, recovery, and nutrition prompts based on your activity." />
      <div className="space-y-5">
        {items.map((item) => (
          <Card key={item.id} className="rounded-[28px] border-emerald-400/20 px-6 py-5">
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div>
                <div className="mb-3"><Pill tone="accent">{item.category}</Pill></div>
                <h2 className="text-[2rem] font-black leading-tight text-white">{item.title}</h2>
                <p className="mt-3 max-w-4xl text-base leading-8 text-slate-400">{item.body}</p>
              </div>
              <div className="flex min-w-[210px] gap-3 md:justify-end">
                <Button className="h-11 px-5">{item.actionLabel}</Button>
                <button className="h-11 rounded-xl border border-white/8 px-5 text-slate-400 transition hover:text-white">Dismiss</button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </AppLayout>
  )
}
