import type { ButtonHTMLAttributes, ReactNode } from 'react'

export const SectionTitle = ({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) => (
  <div className="mb-6 flex flex-col justify-between gap-3 md:flex-row md:items-center">
    <div>
      <h1 className="text-4xl font-black tracking-tight text-white">{title}</h1>
      {subtitle ? <p className="mt-2 text-slate-400">{subtitle}</p> : null}
    </div>
    {action}
  </div>
)

export const Card = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className={`rounded-3xl border border-borderSoft bg-panel/90 p-5 shadow-glow ${className}`}>{children}</div>
)

export const Pill = ({ children, tone = 'default' }: { children: ReactNode; tone?: 'default' | 'accent' }) => (
  <span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${tone === 'accent' ? 'bg-emerald-400/15 text-emerald-300' : 'bg-white/5 text-slate-300'}`}>{children}</span>
)

export const Button = ({ children, className = '', ...props }: ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button className={`rounded-xl bg-gradient-to-r from-emerald-400 to-green-500 px-4 py-2 font-semibold text-slate-900 ${className}`} {...props}>{children}</button>
)

export const StatCard = ({ title, value, subtitle, tag }: { title: string; value: string; subtitle?: string; tag?: string }) => (
  <Card className="min-h-[150px]">
    <div className="mb-6 flex items-start justify-between">
      <div className="h-11 w-11 rounded-2xl bg-emerald-400/10" />
      {tag ? <Pill tone="accent">{tag}</Pill> : null}
    </div>
    <div className="text-4xl font-black tracking-tight text-white">{value}</div>
    <div className="mt-2 text-lg font-bold text-slate-200">{title}</div>
    {subtitle ? <p className="mt-1 text-sm text-slate-400">{subtitle}</p> : null}
  </Card>
)
