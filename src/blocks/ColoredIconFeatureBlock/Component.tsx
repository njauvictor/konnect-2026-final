import {
  Boxes,
  Cable,
  CircuitBoard,
  Clock,
  Cloud,
  Code,
  Database,
  FileCode2,
  FlaskConical,
  Gamepad2,
  Gauge,
  GitBranch,
  Globe2,
  Headphones,
  Layers,
  LayoutGrid,
  Lightbulb,
  Network,
  Puzzle,
  ShieldCheck,
  Tv,
  Wifi,
  Zap,
  type LucideIcon,
} from 'lucide-react'

import type { ColoredIconFeatureBlock as ColoredIconFeatureBlockProps } from '@/payload-types'

const iconMap: Record<string, LucideIcon> = {
  boxes: Boxes,
  cable: Cable,
  circuitboard: CircuitBoard,
  clock: Clock,
  cloud: Cloud,
  code: Code,
  database: Database,
  filecode2: FileCode2,
  flaskconical: FlaskConical,
  gamepad: Gamepad2,
  gauge: Gauge,
  gitbranch: GitBranch,
  globe: Globe2,
  headphones: Headphones,
  layers: Layers,
  layoutgrid: LayoutGrid,
  lightbulb: Lightbulb,
  network: Network,
  puzzle: Puzzle,
  shield: ShieldCheck,
  tv: Tv,
  wifi: Wifi,
  zap: Zap,
}

const colorMap: Record<string, string> = {
  amber: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  cyan: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400',
  emerald: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  lime: 'bg-lime-400/20 text-lime-700 dark:text-lime-300',
  navy: 'bg-[#193354]/10 text-[#193354] dark:bg-[#4DC1DF]/15 dark:text-[#4DC1DF]',
  rose: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
  violet: 'bg-violet-500/10 text-violet-600 dark:text-violet-400',
}

export const ColoredIconFeatureBlock = ({
  description,
  eyebrow,
  heading,
  items,
}: ColoredIconFeatureBlockProps) => {
  if (!items || items.length === 0) return null

  return (
    <section className="w-full px-4 py-16 md:px-6 lg:px-12 md:py-24">
      <div className="mx-auto max-w-[1400px] space-y-10">
        <div className="mx-auto max-w-3xl space-y-4 text-center">
          {eyebrow ? (
            <p className="text-xs font-bold tracking-[0.22em] text-[#4DC1DF] uppercase">
              {eyebrow}
            </p>
          ) : null}
          <h2 className="text-[clamp(1.9rem,4vw,3rem)] leading-[1.1] font-extrabold tracking-[-0.02em] text-[#193354] dark:text-white">
            {heading}
          </h2>
          {description ? (
            <p className="mx-auto max-w-[700px] text-base leading-relaxed text-[#5b6b80] md:text-lg dark:text-white/65">
              {description}
            </p>
          ) : null}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => {
            const Icon = iconMap[item.icon] || Wifi
            const colorClass = colorMap[item.color] || colorMap.cyan

            return (
              <div
                className="group rounded-2xl border border-[#193354]/10 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-white/[0.04]"
                key={index}
              >
                <div
                  className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-110 ${colorClass}`}
                >
                  <Icon aria-hidden="true" className="h-6 w-6" />
                </div>
                <h3 className="mb-2 font-bold text-[#193354] transition-colors group-hover:text-[#0e8fb0] dark:text-white">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#5b6b80] dark:text-white/60">
                  {item.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
