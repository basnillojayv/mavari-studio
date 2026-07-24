import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/site/reveal";
import { type ServiceContent } from "@/data/content";

/**
 * ServicesList - the exported service rows (blueprint 12 sec 7.5): index /
 * service / deliverables at 80px / 1.1fr / 1.3fr. Renders the approved
 * nine-service list; deliverables are descriptive scope, not claims.
 */
function ServiceRow({ service, index }: { service: ServiceContent; index: number }) {
  const number = String(index + 1).padStart(2, "0");
  return (
    <Reveal className="border-line-hairline grid grid-cols-1 gap-[clamp(20px,4vw,60px)] border-t py-[clamp(34px,4vw,56px)] lg:grid-cols-[80px_minmax(0,1.1fr)_minmax(0,1.3fr)]">
      <div aria-hidden className="font-display text-sand-500 text-[20px]">
        {number}
      </div>
      <div>
        <h2 className="font-display text-navy text-[clamp(2rem,3.4vw,3rem)] tracking-[-0.02em]">
          {service.title}
        </h2>
        <p className="text-text-muted mt-3 max-w-[22em] text-[16px] leading-[1.55]">
          {service.shortDescription}
        </p>
      </div>
      <ul className="m-0 list-none columns-1 [column-gap:30px] self-center p-0 sm:columns-2">
        {service.deliverables.map((item) => (
          <li
            key={item}
            className="border-line-hairline text-navy break-inside-avoid border-b py-2 text-[14.5px]"
          >
            {item}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

export function ServicesList({ services }: { services: ServiceContent[] }) {
  return (
    <section className="pb-[clamp(60px,7vw,90px)]">
      <Container>
        {services.map((service, index) => (
          <ServiceRow key={service.id} service={service} index={index} />
        ))}
      </Container>
    </section>
  );
}
