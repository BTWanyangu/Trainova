import { FormEvent, useState } from 'react'
import { Activity, ArrowRight, Dumbbell, Apple, Flame, Github, Sparkles } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'

type Mode = 'signin' | 'signup'

export const AuthPage = () => {
  const { signIn, signUp } = useAuth()
  const navigate = useNavigate()

  const [mode, setMode] = useState<Mode>('signin')
  const [fullName, setFullName] = useState('Alex Morgan')
  const [email, setEmail] = useState('alex@example.com')
  const [password, setPassword] = useState('password123')
  const [confirmPassword, setConfirmPassword] = useState('password123')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleGetStarted = () => {
    setMode('signup')
    setError('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      if (mode === 'signup') {
        if (!fullName.trim()) {
          throw new Error('Full name is required')
        }

        if (password.length < 6) {
          throw new Error('Password must be at least 6 characters')
        }

        if (password !== confirmPassword) {
          throw new Error('Passwords do not match')
        }

        await signUp(fullName, email, password)
      } else {
        await signIn(email, password)
      }

      navigate('/app')
    } catch (err: any) {
      setError(err.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#020817] text-white">
      <header className="sticky top-0 z-10 border-b border-white/5 bg-[#041126]/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-300 shadow-glow">
              <Activity size={20} />
            </div>
            <span className="text-3xl font-black tracking-tight text-cyan-400">Trainova</span>
          </div>

          <nav className="hidden items-center gap-9 text-sm text-slate-300 md:flex">
            <a href="#features" className="transition hover:text-white">Features</a>
            <a href="#pricing" className="transition hover:text-white">Pricing</a>
          </nav>

          <button
            onClick={handleGetStarted}
            className="rounded-xl bg-emerald-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:brightness-110"
          >
            Get Started
          </button>
        </div>
      </header>

      <main className="relative isolate overflow-hidden px-6 py-16 sm:py-20">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,rgba(16,185,129,0.08),transparent_18%),linear-gradient(180deg,#020817_0%,#041126_100%)]" />

        <div className="mx-auto grid min-h-[calc(100vh-160px)] max-w-7xl items-center gap-10 lg:grid-cols-[1.1fr_460px]">
          <section className="hidden lg:block">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-300">
                <Sparkles size={15} />
                AI-powered strength coaching and recovery insights
              </div>

              <h1 className="max-w-xl text-6xl font-black leading-[1.02] tracking-tight text-white">
                Train harder.
                <br />
                Recover smarter.
              </h1>

              <p className="mt-5 max-w-xl text-lg leading-8 text-slate-400">
                Personalized plans, exercise guidance, form analysis, nutrition support, and progress tracking in one sharp fitness dashboard.
              </p>

              <div className="mt-10 grid max-w-xl grid-cols-3 gap-4">
                {[
                  { label: 'Strength Blocks', icon: Dumbbell },
                  { label: 'Macro Tracking', icon: Apple },
                  { label: 'Daily Readiness', icon: Flame },
                ].map(({ label, icon: Icon }) => (
                  <div key={label} className="rounded-3xl border border-white/8 bg-white/[0.03] p-5 shadow-glow">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-400/10 text-emerald-300">
                      <Icon size={20} />
                    </div>
                    <div className="text-sm font-semibold text-slate-200">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="mx-auto w-full max-w-[420px] rounded-[28px] border border-white/15 bg-[linear-gradient(180deg,rgba(15,23,42,0.92),rgba(9,17,38,0.98))] p-6 shadow-[0_0_0_1px_rgba(16,185,129,0.12),0_30px_80px_rgba(0,0,0,0.45)] sm:p-7">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-400/10 text-emerald-300">
              <Activity size={26} />
            </div>

            <h2 className="text-center text-5xl font-black tracking-tight text-white">
              {mode === 'signin' ? 'Welcome Back' : 'Create Account'}
            </h2>

            <p className="mt-3 text-center text-lg text-slate-400">
              {mode === 'signin'
                ? 'Sign in to continue your fitness journey'
                : 'Sign up to start your fitness journey'}
            </p>

            <form className="mt-8 space-y-4" onSubmit={onSubmit}>
              {mode === 'signup' && (
                <label className="block">
                  <span className="mb-2 block text-sm text-slate-300">Full Name</span>
                  <input
                    className="h-12 w-full rounded-xl border border-white/10 bg-[#071222] px-4 text-slate-100 outline-none placeholder:text-slate-500 focus:border-emerald-300"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                  />
                </label>
              )}

              <label className="block">
                <span className="mb-2 block text-sm text-slate-300">Email</span>
                <input
                  type="email"
                  className="h-12 w-full rounded-xl border border-emerald-400/70 bg-[#071222] px-4 text-slate-100 outline-none placeholder:text-slate-500 focus:border-emerald-300"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm text-slate-300">Password</span>
                <input
                  type="password"
                  className="h-12 w-full rounded-xl border border-white/10 bg-[#071222] px-4 text-slate-100 outline-none placeholder:text-slate-500 focus:border-emerald-300"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                />
              </label>

              {mode === 'signup' && (
                <label className="block">
                  <span className="mb-2 block text-sm text-slate-300">Confirm Password</span>
                  <input
                    type="password"
                    className="h-12 w-full rounded-xl border border-white/10 bg-[#071222] px-4 text-slate-100 outline-none placeholder:text-slate-500 focus:border-emerald-300"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                  />
                </label>
              )}

              <div className="flex items-center justify-between text-sm text-slate-400">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="h-4 w-4 rounded border-white/10 bg-transparent" />
                  Remember me
                </label>
                <button type="button" className="text-slate-400 transition hover:text-white">
                  Forgot password?
                </button>
              </div>

              {error ? (
                <div className="rounded-xl border border-rose-500/25 bg-rose-500/10 px-4 py-3 text-sm text-rose-300">
                  {error}
                </div>
              ) : null}

              <button
                type="submit"
                disabled={loading}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-400 font-semibold text-slate-950 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading
                  ? mode === 'signin'
                    ? 'Signing in...'
                    : 'Creating account...'
                  : mode === 'signin'
                  ? 'Sign In'
                  : 'Sign Up'}
              </button>
            </form>

            <div className="mt-4 text-center text-sm text-slate-500">Or continue with</div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setError('Google login is coming next')}
                className="flex h-11 items-center justify-center gap-2 rounded-xl border border-white/8 bg-white/[0.02] text-sm text-slate-200 transition hover:bg-white/[0.04]"
              >
                <Github size={16} />
                Google
              </button>

              <button
                type="button"
                onClick={() => setError('Apple login is coming next')}
                className="flex h-11 items-center justify-center gap-2 rounded-xl border border-white/8 bg-white/[0.02] text-sm text-slate-200 transition hover:bg-white/[0.04]"
              >
                <ArrowRight size={16} />
                Apple
              </button>
            </div>

            <p className="mt-6 text-center text-sm text-slate-400">
              {mode === 'signin' ? (
                <>
                  Don&apos;t have an account?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setMode('signup')
                      setError('')
                    }}
                    className="font-semibold text-emerald-300"
                  >
                    Sign up
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setMode('signin')
                      setError('')
                    }}
                    className="font-semibold text-emerald-300"
                  >
                    Sign in
                  </button>
                </>
              )}
            </p>
          </section>
        </div>
      </main>
    </div>
  )
}