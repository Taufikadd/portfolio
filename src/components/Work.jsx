import ProjectCard from './ProjectCard'
import CountUp from './CountUp'

export default function Work() {
  return (
    <section className="section" id="work">
      <div className="section-header">
        <span className="section-num">01</span>
        <span className="section-title">Selected work</span>
      </div>
      <div className="work-grid">
        <ProjectCard
          span="large"
          tag="Fintech · Dashboard · 2024"
          title="Clearpath — investment analytics redesign"
          desc={
            <>
              Redesigned a complex portfolio dashboard for <CountUp target={80} />k+ retail investors,
              reducing task time by <CountUp target={41} />% and lifting NPS by <CountUp target={28} /> points.
            </>
          }
        >
          <svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg">
            <rect width="560" height="320" fill="#E8F0FF"/>
            <rect x="32" y="32" width="240" height="140" rx="10" fill="#fff" opacity="0.7"/>
            <rect x="48" y="52" width="80" height="8" rx="4" fill="#C0CCEE"/>
            <rect x="48" y="68" width="120" height="6" rx="3" fill="#D8DFF5"/>
            <rect x="48" y="82" width="100" height="6" rx="3" fill="#D8DFF5"/>
            <rect x="48" y="104" width="180" height="52" rx="8" fill="#E8EDFF"/>
            <rect x="60" y="116" width="60" height="6" rx="3" fill="#B0BBEE"/>
            <rect x="60" y="128" width="40" height="16" rx="3" fill="#4A6CF7"/>
            <rect x="288" y="32" width="240" height="64" rx="10" fill="#fff" opacity="0.7"/>
            <rect x="304" y="50" width="64" height="6" rx="3" fill="#C0CCEE"/>
            <rect x="304" y="62" width="48" height="18" rx="4" fill="#22C55E" opacity="0.25"/>
            <rect x="288" y="108" width="112" height="64" rx="10" fill="#4A6CF7" opacity="0.15"/>
            <rect x="412" y="108" width="116" height="64" rx="10" fill="#fff" opacity="0.7"/>
            <rect x="32" y="188" width="496" height="100" rx="10" fill="#fff" opacity="0.55"/>
            <rect x="52" y="208" width="56" height="56" rx="6" fill="#E8EDFF"/>
            <rect x="120" y="210" width="120" height="6" rx="3" fill="#C0CCEE"/>
            <rect x="120" y="222" width="80" height="6" rx="3" fill="#D8DFF5"/>
            <rect x="380" y="208" width="120" height="30" rx="6" fill="#4A6CF7"/>
            <rect x="396" y="218" width="88" height="10" rx="4" fill="#fff" opacity="0.5"/>
          </svg>
        </ProjectCard>

        <ProjectCard
          span="small"
          tag="Mobile · UX/UI · 2024"
          title="Bloom — savings habit app"
          desc="End-to-end design for a micro-savings product targeting Gen Z. 4.8 App Store rating at launch."
        >
          <svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg">
            <rect width="320" height="200" fill="#FFF0E8"/>
            <rect x="80" y="20" width="160" height="280" rx="20" fill="#fff" opacity="0.7"/>
            <rect x="96" y="36" width="128" height="12" rx="6" fill="#E8D0C0"/>
            <rect x="96" y="56" width="128" height="56" rx="10" fill="#FF7A45" opacity="0.2"/>
            <rect x="110" y="68" width="50" height="8" rx="4" fill="#FF7A45" opacity="0.6"/>
            <rect x="110" y="80" width="80" height="18" rx="4" fill="#FF7A45"/>
            <rect x="96" y="122" width="60" height="48" rx="8" fill="#FFF0E8"/>
            <rect x="164" y="122" width="60" height="48" rx="8" fill="#FFF0E8"/>
            <rect x="96" y="178" width="128" height="32" rx="16" fill="#0A0A0A"/>
          </svg>
        </ProjectCard>

        <ProjectCard
          span="half"
          tag="SaaS · Design system · 2023"
          title="Verdant — internal design system"
          desc={
            <>
              Built a <CountUp target={400} />-component system adopted by <CountUp target={12} /> product teams,
              cutting design-to-dev handoff time in half.
            </>
          }
        >
          <svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg">
            <rect width="400" height="220" fill="#EDFAF3"/>
            <rect x="24" y="20" width="352" height="180" rx="12" fill="#fff" opacity="0.6"/>
            <rect x="40" y="36" width="200" height="8" rx="4" fill="#B8E8CC"/>
            <rect x="40" y="52" width="300" height="0.5" fill="#D0EDD8"/>
            <rect x="40" y="66" width="80" height="24" rx="6" fill="#22C55E" opacity="0.2"/>
            <rect x="130" y="66" width="80" height="24" rx="6" fill="#E0F5E8"/>
            <rect x="220" y="66" width="80" height="24" rx="6" fill="#E0F5E8"/>
            <rect x="40" y="106" width="310" height="80" rx="8" fill="#F4FBF6"/>
            <rect x="56" y="120" width="120" height="6" rx="3" fill="#B8E8CC"/>
            <rect x="56" y="134" width="200" height="28" rx="4" fill="#E0F5E8"/>
            <rect x="280" y="118" width="56" height="28" rx="14" fill="#22C55E"/>
          </svg>
        </ProjectCard>

        <ProjectCard
          span="half"
          tag="Research · Strategy · 2023"
          title="Nexus — B2B onboarding overhaul"
          desc={
            <>
              User research and redesign that dropped onboarding drop-off from <CountUp target={62} />% to <CountUp target={18} />% in three months.
            </>
          }
        >
          <svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg">
            <rect width="400" height="220" fill="#F5F0FF"/>
            <circle cx="200" cy="110" r="75" fill="#9B72F7" opacity="0.1"/>
            <circle cx="200" cy="110" r="50" fill="#9B72F7" opacity="0.12"/>
            <circle cx="200" cy="110" r="26" fill="#9B72F7" opacity="0.25"/>
            <circle cx="200" cy="110" r="12" fill="#9B72F7"/>
            <rect x="20" y="94" width="88" height="32" rx="16" fill="#fff" opacity="0.8"/>
            <rect x="292" y="94" width="88" height="32" rx="16" fill="#fff" opacity="0.8"/>
            <rect x="168" y="20" width="64" height="28" rx="14" fill="#fff" opacity="0.8"/>
            <rect x="168" y="172" width="64" height="28" rx="14" fill="#fff" opacity="0.8"/>
            <rect x="36" y="102" width="56" height="8" rx="4" fill="#C8B0F0"/>
            <rect x="308" y="102" width="56" height="8" rx="4" fill="#C8B0F0"/>
          </svg>
        </ProjectCard>
      </div>
    </section>
  )
}
