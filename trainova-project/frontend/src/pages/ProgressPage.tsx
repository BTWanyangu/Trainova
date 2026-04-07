import { useEffect, useState } from 'react'
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, LineChart, Line } from 'recharts'
import { AppLayout } from '../layouts/AppLayout'
import { Card, SectionTitle, StatCard } from '../components/UI'
import { api } from '../services/api'

type ProgressResponse = {
  summary: { title: string; value: string; tag: string }[]
  volume: { week: string; value: number }[]
  lifts: { name: string; current: string; starting: string; gain: string; values: number[] }[]
}

const chartStroke = '#19e3a2'
const gridColor = 'rgba(148,163,184,0.1)'

export const ProgressPage = () => {
  const [data, setData] = useState<ProgressResponse | null>(null)

  useEffect(() => {
    void api.get('/app/progress').then((res) => setData(res.data))
  }, [])

  return (
    <AppLayout>
      <SectionTitle title="Progress" subtitle="See how your strength, volume, and consistency are trending." />

      <div className="grid gap-5 xl:grid-cols-4">
        {(data?.summary ?? []).map((card) => (
          <StatCard key={card.title} title={card.title} value={card.value} tag={card.tag} />
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_1fr]">
        <Card className="rounded-[28px]">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-black text-white">Weekly Volume</h2>
              <p className="text-slate-400">Total lifted load over the last 12 weeks</p>
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data?.volume ?? []}>
                <CartesianGrid stroke={gridColor} vertical={false} />
                <XAxis dataKey="week" stroke="#64748b" tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: '#081120', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16 }} />
                <Bar dataKey="value" fill={chartStroke} radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="rounded-[28px]">
          <div>
            <h2 className="text-3xl font-black text-white">Trend Snapshot</h2>
            <p className="text-slate-400">Smooth volume trend across the same period</p>
          </div>
          <div className="mt-4 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data?.volume ?? []}>
                <defs>
                  <linearGradient id="volumeFill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor={chartStroke} stopOpacity={0.45} />
                    <stop offset="100%" stopColor={chartStroke} stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke={gridColor} vertical={false} />
                <XAxis dataKey="week" stroke="#64748b" tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: '#081120', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16 }} />
                <Area type="monotone" dataKey="value" stroke={chartStroke} fill="url(#volumeFill)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        {(data?.lifts ?? []).map((lift) => (
          <Card key={lift.name} className="rounded-[28px]">
            <div className="mb-4 flex items-start justify-between">
              <div>
                <div className="text-3xl font-black text-white">{lift.name}</div>
                <div className="mt-2 text-slate-400">Starting: {lift.starting} · Current: {lift.current}</div>
              </div>
              <div className="rounded-full bg-emerald-400/10 px-3 py-1 text-sm font-semibold text-emerald-300">{lift.gain}</div>
            </div>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={lift.values.map((value, index) => ({ week: index + 1, value }))}>
                  <CartesianGrid stroke={gridColor} vertical={false} />
                  <XAxis dataKey="week" stroke="#64748b" tickLine={false} axisLine={false} />
                  <YAxis stroke="#64748b" tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ background: '#081120', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16 }} />
                  <Line type="monotone" dataKey="value" stroke={chartStroke} strokeWidth={3} dot={{ r: 4, strokeWidth: 0, fill: chartStroke }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        ))}
      </div>
    </AppLayout>
  )
}
