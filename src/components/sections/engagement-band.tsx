import Link from "next/link";
import { Minus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/site/reveal";
import { type EngagementModel } from "@/data/content";
import { cn } from "@/lib/utils";

/**
 * EngagementBand - the exported inverse engagement-card band (blueprint 11
 * EngagementCards, blueprint 12 sec 7.5): navy surface, auto-fit cards. Editorial
 * engagement models, no unverified "most popular" style claims. CTAs -> /contact.
 */
export function EngagementBand({ models }: { models: EngagementModel[] }) {
  return (
    <section className="bg-surface-inverse text-text-on-dark py-[clamp(90px,10vw,140px)]">
      <Container>
        <Reveal>
          <Eyebrow tone="on-dark" number="05" rule>
            Ways to work together
          </Eyebrow>
        </Reveal>
        <div className="mt-[50px] grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-[clamp(20px,2vw,28px)]">
          {models.map((model, index) => (
            <Reveal
              key={model.id}
              delay={index * 80}
              className={cn(
                "border-line-on-dark flex flex-col border p-[clamp(28px,3vw,40px)]",
                model.highlighted && "bg-[rgb(247_244_238_/_0.05)]",
              )}
            >
              <h3 className="font-display text-linen text-[2rem]">{model.title}</h3>
              <p className="text-text-on-dark-muted mt-[10px] mb-6 min-h-[2.6em] text-[13.5px]">
                {model.description}
              </p>
              <ul className="m-0 flex-1 list-none p-0">
                {model.items.map((item) => (
                  <li
                    key={item}
                    className="border-line-on-dark text-linen flex items-center gap-2.5 border-t py-2.5 text-[14px]"
                  >
                    <Minus size={16} strokeWidth={1.5} className="text-sand shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-[26px]">
                <Button
                  asChild
                  fullWidth
                  variant={model.highlighted ? "accent" : "secondary"}
                  className={cn(
                    !model.highlighted &&
                      "border-line-on-dark text-text-on-dark hover:border-text-on-dark",
                  )}
                >
                  <Link href="/contact">Enquire</Link>
                </Button>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
