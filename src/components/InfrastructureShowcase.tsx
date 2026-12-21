import { Link } from 'react-router-dom'
import { Reveal } from './MotionPrimitives'

const DIVISIONS = [
  {
    title: 'Printing Division',
    image: '/images/mfg-rotogravure.jpg',
    alt: 'Kflex Expert ExperPAC 3000 rotogravure printing division',
    href: '/manufacturing#rotogravure-printing',
  },
  {
    title: 'Lamination and Coating Division',
    image: '/images/mfg-lamination.jpg',
    alt: 'Kflex multi-story lamination and coating division',
    href: '/manufacturing#solventless-lamination',
  },
  {
    title: 'Pouching Division',
    image: '/images/mfg-pouching.jpg',
    alt: 'Kflex automated pouching division converting line',
    href: '/manufacturing#pouching',
  },
  {
    title: 'Slitting Division',
    image: '/images/mfg-slitting.jpg',
    alt: 'Kflex precision slitting and rewinding division',
    href: '/manufacturing#slitting',
  },
] as const

interface InfrastructureShowcaseProps {
  background?: 'white' | 'cream'
}

/**
 * Clean, frameless editorial infrastructure layout — no bordered card boxes.
 * Left: vertical-rule statement quote in Newsreader serif + capacity line.
 * Right: 2×2 real machinery photography with open typographic division titles.
 */
export function InfrastructureShowcase({ background = 'white' }: InfrastructureShowcaseProps) {
  const bg = background === 'cream' ? 'bg-[#F5F4F1]' : 'bg-white'

  return (
    <section className={`border-t border-[#D9DDE0] py-20 lg:py-28 ${bg}`}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Editorial pull-quote column */}
          <Reveal className="lg:col-span-4 lg:pt-2">
            <blockquote className="border-l-2 border-[#161C23] pl-6">
              <p
                className="text-[1.5rem] font-semibold leading-[1.32] tracking-[-0.01em] text-[#161C23] sm:text-[1.9rem]"
              >
                Modern infrastructure capable of manufacturing flexible packaging material with precision.
              </p>
            </blockquote>

            <p className="mt-7 pl-6 text-sm leading-relaxed text-[#4A5460] sm:text-[15px]">
              Kflex has a capacity to produce more than <span className="whitespace-nowrap font-semibold text-[#161C23]">6,000&nbsp;MT</span>{' '}
              per annum across integrated printing, lamination, slitting, and pouching lines.
            </p>

            <div className="mt-7 pl-6">
              <Link
                to="/manufacturing"
                className="inline-flex items-center gap-2 border-b border-[#161C23] pb-1 text-sm font-semibold text-[#161C23] transition-colors hover:border-[#E30016] hover:text-[#E30016]"
              >
                Explore full manufacturing workflow →
              </Link>
            </div>
          </Reveal>

          {/* Frameless 2×2 real machinery photography grid */}
          <div className="grid grid-cols-2 gap-x-5 gap-y-9 sm:gap-x-8 sm:gap-y-12 lg:col-span-8">
            {DIVISIONS.map((div, idx) => (
              <Reveal key={div.title} delay={idx * 0.06}>
                <Link to={div.href} className="group block">
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#EAE8E3]">
                    <img
                      src={div.image}
                      alt={div.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                  <h3
                    className="mt-3.5 text-[1rem] font-semibold leading-snug text-[#161C23] transition-colors group-hover:text-[#E30016] sm:mt-4 sm:text-[1.3rem]"
                  >
                    {div.title}
                  </h3>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
