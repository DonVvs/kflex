import SideRays from './SideRays'

export function PageIntroRays() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <SideRays
        rayColor1="#E30016"
        rayColor2="#9B3942"
        origin="top-right"
        speed={4.5}
        intensity={1.65}
        spread={1.8}
        density={5}
        sharpness={0.55}
        falloff={1.8}
        glow={0.55}
        followMouse={false}
        intro={false}
        opacity={0.78}
        maxDevicePixelRatio={1.5}
      />
    </div>
  )
}
