import { useEffect, useState } from 'react'
import { AppLayout } from '../layouts/AppLayout'
import { Card, Pill, SectionTitle } from '../components/UI'
import { api } from '../services/api'

type ProfileResponse = {
  fullName: string
  email: string
  age: number
  gender: string
  heightCm: number
  weightKg: number
  membership: string
  nextBillingDate: string
  achievements: { title: string; body: string }[]
}

const Detail = ({ label, value }: { label: string; value: string | number }) => (
  <div>
    <div className="text-sm text-slate-500">{label}</div>
    <div className="mt-1 text-lg font-bold text-white">{value}</div>
  </div>
)

export const ProfilePage = () => {
  const [data, setData] = useState<ProfileResponse | null>(null)

  useEffect(() => {
    void api.get('/app/profile').then((res) => setData(res.data))
  }, [])

  return (
    <AppLayout>
      <SectionTitle title="Profile" subtitle="Your athlete profile, plan identity, and membership details." />
      <div className="grid gap-6 xl:grid-cols-[1fr_0.7fr]">
        <Card className="rounded-[28px]">
          <div className="flex flex-col gap-5 border-b border-white/6 pb-6 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="text-4xl font-black text-white">{data?.fullName}</div>
              <div className="mt-2 text-slate-400">{data?.email}</div>
            </div>
            <Pill tone="accent">{data?.membership ?? 'Premium User'}</Pill>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <Detail label="Age" value={data?.age ?? '-'} />
            <Detail label="Gender" value={data?.gender ?? '-'} />
            <Detail label="Height" value={`${data?.heightCm ?? '-'} cm`} />
            <Detail label="Weight" value={`${data?.weightKg ?? '-'} kg`} />
            <Detail label="Next Billing" value={data?.nextBillingDate ?? '-'} />
            <Detail label="Account Tier" value={data?.membership ?? '-'} />
          </div>
        </Card>
        <Card className="rounded-[28px]">
          <h2 className="text-3xl font-black text-white">Achievements</h2>
          <div className="mt-5 space-y-4">
            {(data?.achievements ?? []).map((achievement) => (
              <div key={achievement.title} className="rounded-2xl border border-white/8 bg-white/[0.02] p-4">
                <div className="text-xl font-bold text-white">{achievement.title}</div>
                <div className="mt-2 text-sm leading-7 text-slate-400">{achievement.body}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </AppLayout>
  )
}
