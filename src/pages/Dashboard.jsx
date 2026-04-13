import { useMemo } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

const revenueData = [
  { name: 'Mon', offline: 12, online: 8 },
  { name: 'Tue', offline: 18, online: 10 },
  { name: 'Wed', offline: 20, online: 14 },
  { name: 'Thu', offline: 15, online: 9 },
  { name: 'Fri', offline: 23, online: 16 },
  { name: 'Sat', offline: 19, online: 13 },
  { name: 'Sun', offline: 24, online: 18 },
]

const visitorData = [
  { name: 'Jan', loyal: 210, new: 140, unique: 120 },
  { name: 'Feb', loyal: 230, new: 160, unique: 130 },
  { name: 'Mar', loyal: 250, new: 180, unique: 145 },
  { name: 'Apr', loyal: 270, new: 200, unique: 165 },
  { name: 'May', loyal: 300, new: 220, unique: 185 },
  { name: 'Jun', loyal: 320, new: 235, unique: 200 },
  { name: 'Jul', loyal: 340, new: 255, unique: 220 },
  { name: 'Aug', loyal: 360, new: 275, unique: 240 },
  { name: 'Sep', loyal: 380, new: 295, unique: 260 },
]

const targetData = [
  { name: 'Jan', value: 80 },
  { name: 'Feb', value: 80 },
  { name: 'Mar', value: 80 },
  { name: 'Apr', value: 80 },
  { name: 'May', value: 80 },
  { name: 'Jun', value: 80 },
]

const volumeData = [
  { name: 'Mon', services: 650, volume: 900 },
  { name: 'Wed', services: 600, volume: 850 },
  { name: 'Fri', services: 700, volume: 980 },
]

function StatCard({ tone, title, value, delta }) {
  return (
    <div className={`dash-stat dash-stat--${tone}`}>
      <div className="dash-stat-title">{title}</div>
      <div className="dash-stat-value">{value}</div>
      <div className="dash-stat-delta">{delta}</div>
    </div>
  )
}

function ProgressRow({ label, value }) {
  return (
    <div className="dash-progress-row">
      <div className="dash-progress-label">{label}</div>
      <div className="dash-progress-track" aria-hidden="true">
        <div className="dash-progress-fill" style={{ width: `${value}%` }} />
      </div>
      <div className="dash-progress-val">{value}%</div>
    </div>
  )
}

export default function Dashboard() {
  const email = useMemo(() => localStorage.getItem('auth_email') || 'admin', [])

  return (
    <>
      <header className="dash-header">
        <div className="dash-title">Dashboard</div>
        <div className="dash-user" title={email}>
          {email}
        </div>
      </header>

      <section className="dash-stats">
        <StatCard tone="pink" title="Total Sales" value="$1k" delta="+8% from yesterday" />
        <StatCard
          tone="amber"
          title="Total Orders"
          value="300"
          delta="+5% from yesterday"
        />
        <StatCard tone="green" title="Projects" value="5" delta="+12% this week" />
        <StatCard tone="blue" title="New Users" value="8" delta="0.5% from yesterday" />
      </section>

      <section className="dash-row dash-row--top">
        <div className="dash-card">
          <div className="dash-card-head">
            <div>
              <div className="dash-card-title">Total Revenue</div>
              <div className="dash-card-sub">Weekly overview</div>
            </div>
          </div>
          <div className="dash-chart">
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={revenueData} barCategoryGap={18}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e8edf6" />
                <XAxis dataKey="name" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip />
                <Legend />
                <Bar
                  dataKey="offline"
                  name="Offline Sales"
                  fill="#2563eb"
                  radius={[6, 6, 0, 0]}
                />
                <Bar
                  dataKey="online"
                  name="Online Sales"
                  fill="#22c55e"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="dash-card">
          <div className="dash-card-head">
            <div>
              <div className="dash-card-title">Visitor Insights</div>
              <div className="dash-card-sub">Last 9 months</div>
            </div>
          </div>
          <div className="dash-chart">
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={visitorData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e8edf6" />
                <XAxis dataKey="name" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="loyal"
                  name="Loyal customers"
                  stroke="#22c55e"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="new"
                  name="New customers"
                  stroke="#6366f1"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="unique"
                  name="Unique customers"
                  stroke="#f43f5e"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      <section className="dash-row dash-row--bottom">
          <div className="dash-card">
            <div className="dash-card-head">
              <div className="dash-card-title">Top Projects</div>
            </div>
            <div className="dash-body">
              <ProgressRow label="Corporate Website" value={45} />
              <ProgressRow label="E-commerce" value={29} />
              <ProgressRow label="Landing Pages" value={18} />
            </div>
          </div>

          <div className="dash-card">
            <div className="dash-card-head">
              <div className="dash-card-title">Target vs Reality</div>
            </div>
            <div className="dash-chart dash-chart--sm">
              <ResponsiveContainer width="100%" height={170}>
                <BarChart data={targetData} barCategoryGap={22}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e8edf6" />
                  <XAxis dataKey="name" tickLine={false} axisLine={false} />
                  <YAxis hide />
                  <Tooltip />
                  <Bar dataKey="value" fill="#2563eb" radius={[10, 10, 10, 10]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="dash-card">
            <div className="dash-card-head">
              <div className="dash-card-title">Volume vs Services</div>
            </div>
            <div className="dash-chart dash-chart--sm">
              <ResponsiveContainer width="100%" height={170}>
                <BarChart data={volumeData} barCategoryGap={22}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e8edf6" />
                  <XAxis dataKey="name" tickLine={false} axisLine={false} />
                  <YAxis tickLine={false} axisLine={false} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="services" name="Services" fill="#f97316" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="volume" name="Volume" fill="#2563eb" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
      </section>
    </>
  )
}
