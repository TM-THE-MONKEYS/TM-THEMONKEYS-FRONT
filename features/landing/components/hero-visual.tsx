import Image from "next/image"
import { BellRing, CheckCircle2, FileSpreadsheet, TrendingUp } from "lucide-react"

/** Cacaco no centro e "telas" de sistema flutuando em volta. Só decoração. */
export function HeroVisual() {
  return (
    <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-[460px] lg:max-w-[520px]">
      <div
        className="tm-spin absolute inset-[6%] rounded-full opacity-70"
        style={{
          background:
            "conic-gradient(from 0deg, transparent 0deg, var(--brand-teal) 70deg, transparent 140deg, var(--brand-yellow) 210deg, transparent 260deg, var(--brand-pink) 320deg, transparent 360deg)",
          mask: "radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 2px))",
        }}
      />
      <div className="absolute inset-[16%] rounded-full border border-white/10 bg-white/[0.03]" />

      <div className="tm-float absolute inset-[18%]">
        <Image
          src="/cacaco.webp"
          alt=""
          fill
          priority
          sizes="(max-width: 1024px) 70vw, 360px"
          className="object-contain drop-shadow-[0_30px_40px_rgba(0,0,0,0.45)]"
        />
      </div>

      <div className="tm-float-slow absolute left-0 top-[4%] w-44 sm:top-[8%] sm:w-52 rounded-2xl border border-white/10 bg-white/95 p-3.5 text-ink shadow-2xl sm:left-[-4%]">
        <div className="flex items-center gap-2 text-xs font-semibold text-neutral-500">
          <CheckCircle2 className="size-4 text-brand-teal" />
          Frete entregue
        </div>
        <p className="mt-1 text-sm font-bold">Campinas → Santos</p>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-neutral-200">
          <div className="h-full w-full rounded-full bg-brand-teal" />
        </div>
      </div>

      <div
        className="tm-float absolute right-0 top-[38%] hidden w-48 sm:block rounded-2xl border border-white/10 bg-ink/90 p-3.5 text-white shadow-2xl backdrop-blur sm:right-[-6%]"
        style={{ animationDelay: "-2s" }}
      >
        <div className="flex items-center gap-2 text-xs font-semibold text-white/60">
          <TrendingUp className="size-4 text-brand-yellow" />
          Margem da viagem
        </div>
        <div className="mt-2 flex h-10 items-end gap-1.5">
          {[38, 55, 46, 70, 62, 88].map((height, index) => (
            <span
              key={index}
              className="flex-1 rounded-sm bg-gradient-to-t from-brand-yellow/60 to-brand-yellow"
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
      </div>

      <div
        className="tm-float-slow absolute bottom-[6%] left-[4%] flex items-center gap-3 rounded-2xl border border-white/10 bg-white/95 px-4 py-3 text-ink shadow-2xl"
        style={{ animationDelay: "-3s" }}
      >
        <span className="flex size-8 items-center justify-center rounded-full bg-brand-pink/15">
          <BellRing className="size-4 text-brand-pink" />
        </span>
        <span className="text-sm font-bold">Alerta antes do problema</span>
      </div>

      <div
        className="tm-float absolute bottom-[22%] right-[2%] hidden sm:flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold text-white/80 backdrop-blur"
        style={{ animationDelay: "-1s" }}
      >
        <FileSpreadsheet className="size-4 text-white/60" />
        <span className="line-through decoration-brand-pink decoration-2">planilha</span>
      </div>
    </div>
  )
}
