import { site, telHref } from '../../site'
import { BallMark } from '../components/Brand'

const LINES = ['Privétraining', 'Groep · Duo · Clinic', 'Scholen · Bedrijven'] as const

export function Visitekaartje() {
  return (
    <main className="card-sheet min-h-screen bg-[#e7ebe4] px-6 py-10 text-[#0a2a1d] print:bg-white print:p-0">
      <div className="mx-auto mb-8 flex max-w-[190mm] items-end justify-between gap-4 print:hidden">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0a2a1d]/55">Visitekaartje</p>
          <h1 className="mt-1 font-display text-[28px] font-semibold tracking-[-0.04em]">Tennisschool {site.name}</h1>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="rounded-full bg-[#0a2a1d] px-4 py-2 text-[13px] font-medium text-white"
        >
          Afdrukken
        </button>
      </div>

      <div className="mx-auto grid max-w-[190mm] gap-8 print:gap-6">
        <article className="card-face relative flex h-[55mm] w-[85mm] flex-col justify-between overflow-hidden bg-[#0a2a1d] p-[7mm] text-white shadow-[0_18px_40px_rgba(10,42,29,0.18)] print:shadow-none">
          <div className="flex items-center gap-[3.5mm]">
            <BallMark badge={false} className="size-[12mm] shrink-0" />
            <div className="leading-none">
              <p className="text-[2.4mm] font-semibold uppercase tracking-[0.18em] text-white/55">Tennisschool</p>
              <p className="mt-[1.4mm] font-display text-[4.6mm] font-bold tracking-[-0.03em]">{site.name}</p>
            </div>
          </div>
          <div>
            <p className="text-[2.7mm] font-medium text-[#d7e56a]">{site.role}</p>
            <p className="mt-[1.6mm] font-display text-[4.2mm] font-semibold tracking-[-0.03em]">{site.slogan}</p>
          </div>
          <span className="absolute right-0 top-0 h-full w-[1.4mm] bg-[#ff8a05]" aria-hidden />
        </article>

        <article className="card-face flex h-[55mm] w-[85mm] flex-col justify-between bg-white p-[7mm] text-[#0a2a1d] shadow-[0_18px_40px_rgba(10,42,29,0.12)] print:shadow-none">
          <ul className="space-y-[1.5mm]">
            {LINES.map((line) => (
              <li key={line} className="font-display text-[4mm] font-semibold leading-none tracking-[-0.03em]">
                {line}
              </li>
            ))}
          </ul>
          <div className="text-[2.8mm] leading-[1.45]">
            <p>
              <a href={telHref} className="font-medium">
                {site.phone}
              </a>
            </p>
            <p>{site.email}</p>
            <p className="mt-[1.4mm]">
              {site.address}
              <br />
              {site.postalCity}
            </p>
            <p className="mt-[1.4mm] text-[#0a2a1d]/70">{site.region}</p>
          </div>
        </article>
      </div>
    </main>
  )
}
