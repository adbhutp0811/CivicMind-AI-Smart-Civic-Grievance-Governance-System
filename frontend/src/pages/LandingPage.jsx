import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
} from 'lucide-react'
import api from '../api/client'
import { useAuth } from '../context/AuthContext'
import { getHomeForRole } from '../components/ProtectedRoute'

export default function LandingPage() {
  const { user } = useAuth()
  const [summary, setSummary] = useState(null)

  useEffect(() => {
    api
      .get('/complaints/public_summary/')
      .then((res) => setSummary(res.data))
      .catch(() => {})
  }, [])

  const features = [
    {
      icon: Bot,
      title: 'NLP Grievance Classification',
      desc: 'TF-IDF & Logistic Regression automatically categorizes complaints across 8 civic domains with confidence scoring.',
    },
    {
      icon: Zap,
      title: 'Smart Priority & SLA Prediction',
      desc: 'Detects safety hazards, utility outages, and high-impact zones to assign Low, Medium, High, or Critical urgency.',
    },
    {
      icon: MapPin,
      title: 'Geospatial Duplicate Clustering',
      desc: 'Combines Haversine GPS proximity with cosine text similarity to group nearby duplicate reports automatically.',
    },
    {
      icon: ShieldCheck,
      title: 'Transparent Governance Workflow',
      desc: 'End-to-end accountability from citizen upload to officer field inspection, before/after photos, and audit trails.',
    },
  ]

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Navbar */}
      <header className="sticky top-0 z-20 bg-white/90 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-lg bg-indigo-600 flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div>
              <span className="font-bold text-lg text-slate-900">CivicMind AI</span>
              <span className="hidden sm:inline text-xs text-slate-500 ml-2 border-l border-slate-200 pl-2">
                Smart Civic Grievance &amp; Governance
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/map"
              className="text-sm font-medium text-slate-600 hover:text-indigo-600 hidden sm:inline-block"
            >
              Live Civic Map
            </Link>
            {user ? (
              <Link
                to={getHomeForRole(user.role)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700"
              >
                Open {user.role.charAt(0) + user.role.slice(1).toLowerCase()} Portal
                <ArrowRight className="h-4 w-4" />
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-100"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700"
                >
                  Citizen Register
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-900 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(79,70,229,0.35),transparent_50%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 relative grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 text-xs font-semibold">
              <Sparkles className="h-3.5 w-3.5" />
              AI-Powered Digital Governance Platform
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              From Citizen Complaints to <span className="text-indigo-400">Intelligent Governance.</span>
            </h1>
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
              CivicMind AI connects citizens, municipal officers, and city administrators through automated
              NLP triage, priority prediction, geospatial duplicate detection, and verifiable field resolution.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to={user ? getHomeForRole(user.role) : '/register'}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-lg shadow-indigo-600/25"
              >
                {user ? 'Go to Dashboard' : 'Report an Issue as Citizen'}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-100 font-semibold text-sm"
              >
                Officer / Admin Portal
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-5">
              <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Total Grievances</p>
              <p className="text-3xl font-extrabold text-white mt-2">
                {summary ? summary.total_complaints : '—'}
              </p>
              <p className="text-xs text-indigo-300 mt-1">Geolocated &amp; AI Triaged</p>
            </div>
            <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-5">
              <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Resolution Rate</p>
              <p className="text-3xl font-extrabold text-emerald-400 mt-2">
                {summary ? `${summary.resolution_rate}%` : '—'}
              </p>
              <p className="text-xs text-slate-400 mt-1">Verified with Inspection Photos</p>
            </div>
            <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-5">
              <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Active Field Work</p>
              <p className="text-3xl font-extrabold text-amber-400 mt-2">
                {summary ? summary.active_in_progress : '—'}
              </p>
              <p className="text-xs text-slate-400 mt-1">Assigned &amp; In Progress</p>
            </div>
            <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-5">
              <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Departments</p>
              <p className="text-3xl font-extrabold text-sky-400 mt-2">
                {summary ? summary.departments_connected : '7'}
              </p>
              <p className="text-xs text-slate-400 mt-1">Connected Civic Agencies</p>
            </div>
          </div>
        </div>
      </section>

      {/* AI Capabilities */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            AI Intelligence Engine at Every Step
          </h2>
          <p className="text-slate-600 mt-2 text-sm sm:text-base">
            Every grievance passes through our Python ML &amp; geospatial pipeline before reaching the field officer.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => {
            const Icon = f.icon
            return (
              <div
                key={f.title}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-md transition-shadow"
              >
                <div className="h-11 w-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-slate-900 text-base">{f.title}</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{f.desc}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Three Portals */}
      <section className="bg-white border-t border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-3 gap-6">
          {[
            {
              role: 'Citizen Portal',
              icon: Users,
              points: [
                'GPS auto-capture & interactive Leaflet map pin',
                'Live AI category, priority & duplicate preview',
                'Real-time status timeline & satisfaction rating',
              ],
            },
            {
              role: 'Government Officer Portal',
              icon: CheckCircle2,
              points: [
                'Smart workload-balanced complaint assignments',
                'Accept or reject assignments with mandatory reason',
                'Upload before-and-after inspection photographs',
              ],
            },
            {
              role: 'Administrator Console',
              icon: ShieldCheck,
              points: [
                'City-wide analytics, SLA tracking & hotspot maps',
                'Monitor AI accuracy & retrain classifier on live data',
                'Manage departments, officers, categories & audit logs',
              ],
            },
          ].map((card) => {
            const Icon = card.icon
            return (
              <div key={card.role} className="rounded-2xl border border-slate-200 p-6 bg-slate-50">
                <div className="flex items-center gap-3 mb-4">
                  <Icon className="h-5 w-5 text-indigo-600" />
                  <h3 className="font-bold text-slate-900">{card.role}</h3>
                </div>
                <ul className="space-y-2.5 text-sm text-slate-600">
                  {card.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
