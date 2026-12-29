import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { empresaBenefits, empresaSolutions } from "@/lib/site.config";
import { enterpriseReasons, enterpriseServices, trainingOffer } from "@/lib/empresas.config";
import { Button } from "@/components/ui/Button";
import { CheckList } from "@/components/ui/CheckList";
import { EmpresaFormSection } from "@/components/sections/EmpresaFormSection";

export const metadata: Metadata = {
  title: "Soluciones empresariales",
  description:
    "Consultoría, auditoría, supervisión, TechHub Performance y capacitación para empresas de telecomunicaciones en Perú.",
  alternates: { canonical: "/empresas" },
};

const h2 = "text-[clamp(1.6rem,1.2rem+1.6vw,2.3rem)] leading-[1.1]";

const compareRows = [
  ...enterpriseServices.map((s) => ({ slug: s.slug, name: s.name, offer: s.offer, href: `/empresas/${s.slug}` })),
  { slug: "capacitacion", ...trainingOffer },
];

export default function EmpresasPage() {
  return (
    <>
      <section className="relative overflow-hidden text-white before:absolute before:inset-0 before:z-[1] before:bg-[linear-gradient(90deg,rgba(8,20,41,.96)_0%,rgba(8,20,41,.86)_32%,rgba(8,20,41,.42)_62%,rgba(8,20,41,.12)_100%)] max-[760px]:before:bg-[linear-gradient(180deg,rgba(8,20,41,.55)_0%,rgba(8,20,41,.94)_78%)]">
        <Image
          src="/images/hero/hero-tecnico.jpg"
          alt="Técnico de telecomunicaciones trabajando en una torre, con el skyline de la ciudad de fondo"
          fill
          priority
          sizes="100vw"
          className="object-cover object-right max-[760px]:object-[center_20%]"
        />
        <div className="relative z-[2] mx-auto flex min-h-[clamp(420px,58vw,600px)] max-w-[1280px] items-center px-5 py-[clamp(64px,11vw,132px)] sm:px-8">
          <div className="max-w-[600px]">
            <span className="font-mono-th text-[.72rem] font-medium uppercase tracking-[.14em] text-accent-2">
              Soluciones empresariales
            </span>
            <h1 className="my-4 text-[clamp(2.3rem,1.5rem+3.2vw,3.6rem)] leading-[1.08] font-extrabold text-white">
              Impulsamos el desempeño <span className="text-accent-2">técnico, administrativo y operativo</span> de tu empresa
            </h1>
            <p className="mb-7 max-w-[52ch] text-[clamp(1rem,.94rem+.3vw,1.12rem)] text-white/86">
              Ayudamos a las empresas del sector telecomunicaciones a identificar oportunidades de mejora, fortalecer
              sus procesos, optimizar sus operaciones y desarrollar las competencias de sus equipos de trabajo.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button dataEl="empresas.hero.cta.propuesta" href="#registro-empresa">Solicitar información</Button>
              <Button dataEl="empresas.hero.cta.servicios" href="#servicios" variant="ghost-invert">Ver servicios</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-[clamp(52px,7vw,96px)]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-x-14 gap-y-5 min-[901px]:grid-cols-[0.9fr_1.1fr]">
            <h2 className={h2}>
              No se trata solamente de identificar problemas
            </h2>
            <div className="flex max-w-[64ch] flex-col gap-4 leading-relaxed text-ink-muted">
              <p>
                Se trata de encontrar sus causas, plantear soluciones y contribuir a que las mejoras se implementen.
                Integramos experiencia técnica, análisis operativo, consultoría empresarial, supervisión de campo y
                capacitación especializada para ofrecer soluciones orientadas a resultados.
              </p>
              <p>
                Atendemos a empresas contratistas, operadores de telecomunicaciones y organizaciones que buscan
                mejorar la calidad de sus servicios y la eficiencia de sus operaciones.
              </p>
            </div>
          </div>

          <div id="servicios" data-el="empresas.services.section" className="mt-[clamp(36px,5vw,60px)] grid scroll-mt-24 grid-cols-1 gap-[22px] min-[701px]:grid-cols-2">
            {enterpriseServices.map((s) => (
              <Link
                key={s.slug}
                data-el={`empresas.services.card.${s.slug}`}
                href={`/empresas/${s.slug}`}
                className="group flex flex-col rounded-2xl border border-border bg-surface p-[clamp(24px,3vw,36px)] transition-colors hover:border-brand"
              >
                <h3 className="mb-2.5 text-[clamp(1.4rem,1.2rem+.8vw,1.8rem)] leading-tight">{s.name}</h3>
                <p className="mb-6 text-[.98rem] leading-relaxed text-ink-muted">{s.summary}</p>
                <span className="mt-auto text-[.9rem] font-bold text-brand underline-offset-4 group-hover:underline">
                  Ver {s.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section data-el="empresas.compare.section" className="bg-bg-soft py-[clamp(52px,7vw,96px)]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <h2 className={h2}>¿Qué servicio necesita tu empresa?</h2>
          <table className="mt-7 w-full border-collapse text-left">
            <thead>
              <tr className="border-b-2 border-border-strong text-[.86rem] text-ink-muted">
                <th scope="col" className="w-[34%] py-3 pr-4 font-semibold">Servicio</th>
                <th scope="col" className="py-3 font-semibold">Qué obtienes</th>
              </tr>
            </thead>
            <tbody>
              {compareRows.map((row) => (
                <tr key={row.href} className="border-b border-border align-top">
                  <th scope="row" className="py-4 pr-4 text-[.98rem] font-bold">
                    <Link data-el={`empresas.compare.row.${row.slug}`} href={row.href} className="text-brand underline-offset-4 hover:underline">{row.name}</Link>
                  </th>
                  <td className="py-4 text-[.98rem] text-ink-muted">{row.offer}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section data-el="empresas.reasons.section" className="py-[clamp(52px,7vw,96px)]">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-x-14 gap-y-8 px-5 sm:px-8 min-[901px]:grid-cols-[0.8fr_1.4fr]">
          <h2 className={h2}>¿Por qué elegir TechHub Perú?</h2>
          <dl className="border-b border-border">
            {enterpriseReasons.map((r) => (
              <div key={r.title} className="grid grid-cols-1 gap-x-8 gap-y-1.5 border-t border-border py-5 min-[621px]:grid-cols-[0.8fr_1.4fr]">
                <dt className="font-bold">{r.title}</dt>
                <dd className="text-[.96rem] leading-relaxed text-ink-muted">{r.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="capacitacion" data-el="empresas.benefits.section" className="scroll-mt-20 bg-navy text-white">
        <div className="mx-auto max-w-[1280px] px-5 py-[clamp(60px,8vw,112px)] sm:px-8">
          <div className="mx-auto mb-[clamp(30px,5vw,48px)] max-w-[620px] text-center">
            <span className="font-mono-th text-[.72rem] font-medium uppercase tracking-[.14em] text-accent-2">
              Por qué capacitar con TechHub
            </span>
            <h2 className={`${h2} mt-3 text-white`}>Lo que gana tu operación</h2>
          </div>
          <CheckList
            invert
            items={empresaBenefits}
            dataEl="empresas.benefits.item"
            className="mx-auto grid max-w-[920px] grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2"
          />
        </div>
      </section>

      <section data-el="empresas.solutions.section" className="py-[clamp(60px,8vw,112px)]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="mx-auto mb-[clamp(34px,5vw,52px)] max-w-[680px] text-center">
            <span className="font-mono-th text-[.72rem] font-medium uppercase tracking-[.14em] text-brand">Capacitación</span>
            <h2 className={`${h2} mt-3`}>Capacitación para tu empresa</h2>
            <p className="mt-3.5 text-ink-muted">Programas adaptables al modelo de tus operaciones.</p>
          </div>
          <div className="grid grid-cols-1 gap-[22px] min-[621px]:grid-cols-2 min-[981px]:grid-cols-5">
            {empresaSolutions.map((s, i) => (
              <div key={s.title} data-el={`empresas.solutions.card.${i}`} className="rounded-2xl border border-border bg-surface p-6 transition-[transform,box-shadow,border-color] duration-250 hover:-translate-y-1 hover:border-border-strong hover:shadow-[var(--shadow-md)]">
                <h3 className="mb-2 text-[1.05rem] font-bold">{s.title}</h3>
                <p className="text-[.88rem] text-ink-muted">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EmpresaFormSection />
    </>
  );
}
