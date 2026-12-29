import { siteConfig } from "@/lib/site.config";
import { Button } from "@/components/ui/Button";
import { CheckList } from "@/components/ui/CheckList";
import { EmpresaForm } from "@/components/sections/EmpresaForm";

/** `service`: nombre del servicio que llega preseleccionado en el formulario. */
export function EmpresaFormSection({ service }: { service?: string }) {
  const message = encodeURIComponent(
    `Hola TechHub, quisiera información sobre ${service ?? "sus soluciones empresariales"}`,
  );

  return (
    <section id="registro-empresa" data-el="empresas.form.section" className="scroll-mt-20 bg-[linear-gradient(120deg,var(--navy)_0%,var(--navy-2)_100%)] py-[clamp(60px,8vw,112px)] text-white">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-start gap-[clamp(28px,4vw,56px)] px-5 sm:px-8 min-[901px]:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="mb-3.5 text-[clamp(1.8rem,1.3rem+2vw,2.6rem)] leading-[1.1] text-white">¿Tu empresa necesita mejorar su operación?</h2>
          <p className="mb-4 max-w-[48ch] text-white/80">
            Conversemos sobre los desafíos de tu organización. Podemos ayudarte a identificar oportunidades de
            mejora y desarrollar una solución acorde con tus necesidades.
          </p>
          <p className="mb-6 max-w-[48ch] font-semibold text-white">Solicita una evaluación inicial de tu requerimiento.</p>
          <CheckList
            invert
            className="mb-8 flex flex-col gap-3.5"
            items={[
              "Un asesor te contacta en menos de 24 horas hábiles.",
              "Propuesta ajustada al tamaño y objetivos de tu operación.",
              "Sin compromiso de contratación.",
            ]}
          />
          <Button dataEl="empresas.form.cta.asesor" href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${message}`} external variant="ghost-invert">
            Contactar a un asesor
          </Button>
        </div>
        <EmpresaForm key={service} defaultService={service} />
      </div>
    </section>
  );
}
