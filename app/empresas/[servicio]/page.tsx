import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteConfig } from "@/lib/site.config";
import { enterpriseServices } from "@/lib/empresas.config";
import { Button } from "@/components/ui/Button";
import { CheckList } from "@/components/ui/CheckList";
import { EmpresaFormSection } from "@/components/sections/EmpresaFormSection";

type Props = PageProps<"/empresas/[servicio]">;

export const dynamicParams = false;

export function generateStaticParams() {
  return enterpriseServices.map((s) => ({ servicio: s.slug }));
}

async function getService(params: Props["params"]) {
  const { servicio } = await params;
  return enterpriseServices.find((s) => s.slug === servicio) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = await getService(params);
  const url = `/empresas/${service.slug}`;
  return {
    title: service.heading,
    description: service.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: `${service.heading} | ${siteConfig.name}`,
      description: service.metaDescription,
      url,
      siteName: siteConfig.name,
      locale: "es_PE",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.heading} | ${siteConfig.name}`,
      description: service.metaDescription,
    },
  };
}

const container = "mx-auto max-w-[1280px] px-5 sm:px-8";
const sectionY = "py-[clamp(52px,7vw,96px)]";
const h2 = "text-[clamp(1.6rem,1.2rem+1.6vw,2.3rem)] leading-[1.1]";

export default async function ServicePage({ params }: Props) {
  const service = await getService(params);
  const el = `empresas.${service.slug}`;
  const others = enterpriseServices.filter((s) => s.slug !== service.slug);

  return (
    <>
      <section data-el={`${el}.hero.section`} className="bg-[linear-gradient(120deg,var(--navy)_0%,var(--navy-2)_100%)] text-white">
        <div className={`${container} py-[clamp(48px,7vw,96px)]`}>
          <nav aria-label="Ruta de navegación" className="mb-6 text-[.84rem] text-white/70">
            <Link data-el={`${el}.breadcrumb.empresas`} href="/empresas" className="underline-offset-4 hover:text-white hover:underline">
              Soluciones empresariales
            </Link>
            <span aria-hidden="true" className="mx-2">/</span>
            <span aria-current="page" className="text-white">{service.name}</span>
          </nav>
          <h1 className="max-w-[20ch] text-[clamp(2.3rem,1.5rem+3.2vw,3.6rem)] leading-[1.08] font-extrabold text-white">
            {service.heading}
          </h1>
          <p className="mt-4 mb-8 max-w-[52ch] text-[clamp(1.05rem,.98rem+.4vw,1.25rem)] text-white/86">{service.tagline}</p>
          <Button dataEl={`${el}.hero.cta.informacion`} href="#registro-empresa">Solicitar información</Button>
        </div>
      </section>

      <section className={sectionY}>
        <div className={container}>
          <div className="flex max-w-[68ch] flex-col gap-4 text-[clamp(1.02rem,.98rem+.25vw,1.15rem)] leading-relaxed text-ink-muted">
            {service.intro.map((p) => <p key={p}>{p}</p>)}
          </div>

          {service.steps && (
            <div data-el={`${el}.steps`} className="mt-[clamp(44px,6vw,72px)]">
              <h2 className={h2}>{service.steps.title}</h2>
              <ol className="mt-8 grid grid-cols-1 gap-x-7 gap-y-8 min-[621px]:grid-cols-2 min-[981px]:grid-cols-5">
                {service.steps.items.map((step, i) => (
                  <li key={step.title} className="border-t-2 border-brand pt-4">
                    <span aria-hidden="true" className="font-display text-[1.9rem] leading-none font-extrabold text-brand">{i + 1}</span>
                    <h3 className="mt-2 mb-2 text-[1.15rem] leading-tight font-bold">{step.title}</h3>
                    <p className="text-[.9rem] leading-relaxed text-ink-muted">{step.description}</p>
                  </li>
                ))}
              </ol>
            </div>
          )}

          <div className="mt-[clamp(44px,6vw,72px)]">
            {service.areas.map((area, i) => (
              <div key={area.title} data-el={`${el}.area.${i}`} className="grid grid-cols-1 gap-x-14 gap-y-6 border-t border-border-strong py-[clamp(32px,4vw,52px)] last:pb-0 min-[901px]:grid-cols-[0.8fr_1.4fr]">
                <div>
                  <h2 className={h2}>{area.title}</h2>
                  {area.description && <p className="mt-3 max-w-[46ch] text-[.94rem] leading-relaxed text-ink-muted">{area.description}</p>}
                </div>
                <CheckList items={area.items} className="grid grid-cols-1 content-start gap-x-8 gap-y-3.5 min-[621px]:grid-cols-2" />
              </div>
            ))}
          </div>

          {service.modalities && (
            <div data-el={`${el}.modalities`} className="mt-[clamp(44px,6vw,72px)]">
              <h2 className={h2}>{service.modalities.title}</h2>
              <div className="mt-7 grid grid-cols-1 gap-[22px] min-[761px]:grid-cols-3">
                {service.modalities.items.map((m) => (
                  <div key={m.title} className="rounded-2xl border border-border bg-surface p-6">
                    <h3 className="mb-2 text-[1.2rem] font-bold">{m.title}</h3>
                    <p className="text-[.92rem] leading-relaxed text-ink-muted">{m.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className={`bg-bg-soft ${sectionY}`}>
        <div className={`${container} grid grid-cols-1 gap-x-14 gap-y-10 min-[901px]:grid-cols-[1.4fr_0.8fr]`}>
          {service.deliverables && (
            <div data-el={`${el}.deliverables`}>
              <h2 className={h2}>Entregables posibles</h2>
              <p className="mt-3 mb-6 text-[.94rem] text-ink-muted">Se definen según el alcance contratado.</p>
              <CheckList items={service.deliverables} className="grid grid-cols-1 gap-x-8 gap-y-3.5 min-[621px]:grid-cols-2" />
            </div>
          )}
          {service.audience && (
            <div data-el={`${el}.audience`}>
              <h2 className={`${h2} mb-6`}>¿A quién está dirigido?</h2>
              <CheckList items={service.audience} className="grid grid-cols-1 gap-x-8 gap-y-3.5 min-[621px]:grid-cols-2" />
            </div>
          )}
          {service.note && (
            <div data-el={`${el}.note`} className="self-start rounded-2xl border border-border-strong bg-surface p-6">
              <h3 className="mb-2 text-[1.2rem] font-bold">{service.note.title}</h3>
              <p className="text-[.94rem] leading-relaxed text-ink-muted">{service.note.text}</p>
            </div>
          )}
        </div>
      </section>

      <EmpresaFormSection service={service.name} />

      <section className={sectionY}>
        <div className={container}>
          <h2 className={h2}>Otras soluciones</h2>
          <div className="mt-7 grid grid-cols-1 gap-[22px] min-[761px]:grid-cols-3">
            {others.map((s) => (
              <Link key={s.slug} data-el={`${el}.others.${s.slug}`} href={`/empresas/${s.slug}`} className="rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-brand">
                <h3 className="mb-2 text-[1.2rem] font-bold">{s.name}</h3>
                <p className="text-[.92rem] leading-relaxed text-ink-muted">{s.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
