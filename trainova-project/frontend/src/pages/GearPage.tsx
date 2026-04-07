import { useEffect, useState } from 'react'
import { AppLayout } from '../layouts/AppLayout'
import { Card, Pill, SectionTitle } from '../components/UI'
import { api } from '../services/api'

type GearItem = { title: string; tag: string; body: string; budget: string }
type GearResponse = { mustHave: GearItem[]; extras: GearItem[] }

const GearBlock = ({ title, items }: { title: string; items: GearItem[] }) => (
  <Card className="rounded-[28px]">
    <h2 className="text-3xl font-black text-white">{title}</h2>
    <div className="mt-5 grid gap-4 md:grid-cols-2">
      {items.map((item) => (
        <div key={item.title} className="rounded-2xl border border-white/8 bg-white/[0.02] p-4">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div className="text-xl font-bold text-white">{item.title}</div>
            <Pill tone={item.tag === 'Essential' ? 'accent' : 'default'}>{item.tag}</Pill>
          </div>
          <div className="text-sm leading-7 text-slate-400">{item.body}</div>
          <div className="mt-4 text-sm font-semibold text-emerald-300">Budget: {item.budget}</div>
        </div>
      ))}
    </div>
  </Card>
)

export const GearPage = () => {
  const [data, setData] = useState<GearResponse | null>(null)

  useEffect(() => {
    void api.get('/app/gear').then((res) => setData(res.data))
  }, [])

  return (
    <AppLayout>
      <SectionTitle title="Gear" subtitle="Recommended essentials and optional accessories for better sessions." />
      <div className="space-y-6">
        <GearBlock title="Must Have" items={data?.mustHave ?? []} />
        <GearBlock title="Helpful Extras" items={data?.extras ?? []} />
      </div>
    </AppLayout>
  )
}
