import { Mic, ShieldCheck, UserCheck, Workflow } from 'lucide-react'

const icons = [Mic, ShieldCheck, Workflow, UserCheck]
const bars = [22, 42, 68, 36, 84, 54, 96, 62, 44, 78, 52, 90, 38, 66, 48, 80, 34, 58, 28, 46, 20]

export default function VoiceVisual({ steps }: { steps: string[] }) {
  const nodes = steps.slice(0, 4)
  if (!nodes.length) return null

  return (
    <div className="vv-shell" aria-hidden="true">
      <div className="vv-wave-card">
        <div className="vv-mic-ring">
          <span className="vv-mic-pulse" />
          <div className="vv-mic-core">
            <Mic size={20} strokeWidth={1.8} />
          </div>
        </div>
        <div className="vv-bars">
          {bars.map((h, i) => (
            <span
              key={i}
              style={{
                height: `${h}%`,
                animationDelay: `${(i % 7) * 0.12}s`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="vv-connector" />

      <div className="vv-pipeline">
        {nodes.map((label, i) => {
          const Icon = icons[i % icons.length]
          return (
            <div className="vv-node" key={label}>
              <div className="vv-node-top">
                <span className="vv-node-num">0{i + 1}</span>
                <span className="vv-node-icon">
                  <Icon size={17} strokeWidth={1.8} />
                </span>
              </div>
              <span className="vv-node-label">{label}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
