import { useEffect, useMemo, useState } from 'react'
import { AppLayout } from '../layouts/AppLayout'
import { Card, Pill, SectionTitle } from '../components/UI'
import { api } from '../services/api'

type Exercise = {
  id: number
  name: string
  muscle: string
  equipment: string
  level: string
  imageUrl: string
  description: string
}

export const ExercisesPage = () => {
  const [items, setItems] = useState<Exercise[]>([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    void api.get('/app/exercises').then((res) => setItems(res.data))
  }, [])

  const filtered = useMemo(() => items.filter((item) => {
    const q = search.toLowerCase()
    return item.name.toLowerCase().includes(q) || item.muscle.toLowerCase().includes(q) || item.equipment.toLowerCase().includes(q)
  }), [items, search])

  return (
    <AppLayout>
      <SectionTitle title="Exercises" subtitle="Browse your training library and movement references." />
      <div className="mb-6 max-w-md">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search movements, muscles, or equipment"
          className="h-12 w-full rounded-2xl border border-white/8 bg-white/[0.03] px-4 text-slate-100 outline-none placeholder:text-slate-500 focus:border-emerald-300"
        />
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((item) => (
          <Card key={item.id} className="overflow-hidden rounded-[28px] p-0">
            <img src={item.imageUrl} alt={item.name} className="h-56 w-full object-cover" />
            <div className="p-5">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <Pill tone="accent">{item.level}</Pill>
                <Pill>{item.muscle}</Pill>
                <Pill>{item.equipment}</Pill>
              </div>
              <h2 className="text-3xl font-black text-white">{item.name}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-400">{item.description}</p>
              <button className="mt-5 h-11 w-full rounded-xl border border-emerald-400/25 bg-emerald-400/10 font-semibold text-emerald-300 transition hover:bg-emerald-400/15">View Details</button>
            </div>
          </Card>
        ))}
      </div>
    </AppLayout>
  )
}
