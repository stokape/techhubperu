import { Button } from "@/components/ui/Button";

export function EmpresaCta() {
  return (
    <section data-el="home.empresa-cta.section" className="bg-navy py-[clamp(48px,7vw,80px)] text-white">
      <div className="mx-auto flex max-w-[1280px] flex-col items-start gap-6 px-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-[46ch]">
          <span className="tech-label !text-accent-2">Para empresas</span>
          <h2 className="mt-2 text-[clamp(1.5rem,1.2rem+1.4vw,2.1rem)] uppercase leading-[1.08] text-white">
            Impulsamos el desempeño de tu empresa
          </h2>
          <p className="mt-3 text-[.94rem] text-white/78">
            Consultoría, auditoría, supervisión, TechHub Performance y capacitación para operadores,
            contratistas y empresas del sector telecomunicaciones.
          </p>
        </div>
        <Button dataEl="home.empresa-cta.cta" href="/empresas" variant="ghost-invert" className="flex-none">
          Ver soluciones
        </Button>
      </div>
    </section>
  );
}
