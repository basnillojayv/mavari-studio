import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Menu, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Divider } from "@/components/ui/divider";
import { EditorialSplit } from "@/components/ui/editorial-split";
import { Eyebrow } from "@/components/ui/eyebrow";
import { IconButton } from "@/components/ui/icon-button";
import { Badge, Tag } from "@/components/ui/tag";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Component specimen",
  robots: { index: false, follow: false },
};

/**
 * Development-only specimen route for the foundational token + component layer
 * (blueprint 10 13, blueprint 11 11). Not shipped to production or search
 * engines; assemble real pages from the exported compositions, not from here.
 */
function Specimen({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-6">
      <Eyebrow rule tone="olive">
        {title}
      </Eyebrow>
      {children}
    </div>
  );
}

export default function SpecimenPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  const buttonVariants = ["primary", "secondary", "ghost", "accent"] as const;
  const buttonSizes = ["sm", "md", "lg"] as const;

  return (
    <main id="main-content">
      <Section spacing="medium" tone="page">
        <Container>
          <Eyebrow number="00" rule>
            MAVARI Design System
          </Eyebrow>
          <h1 className="text-display-xl mt-6">Foundational specimen</h1>
          <p className="text-text-muted mt-5 max-w-[var(--layout-reading)] text-lg">
            Tokens, typography, layout primitives, and the core component library from Sprint 2.
          </p>
        </Container>
      </Section>

      <Section spacing="compact" tone="paper">
        <Container className="flex flex-col gap-12">
          <Specimen title="Type scale">
            <div className="flex flex-col gap-3">
              <p className="text-display-lg">Display lg - Agata</p>
              <p className="text-display-sm">Display sm - Agata</p>
              <p className="text-xl">Text xl subhead - Geist</p>
              <p className="text-md">Text md body - Geist</p>
              <p className="text-text-muted text-sm">Text sm caption - Geist</p>
            </div>
          </Specimen>

          <Divider tone="soft" />

          <Specimen title="Buttons">
            <div className="flex flex-col gap-4">
              {buttonSizes.map((size) => (
                <div key={size} className="flex flex-wrap items-center gap-4">
                  {buttonVariants.map((variant) => (
                    <Button key={variant} variant={variant} size={size}>
                      {variant} {size}
                    </Button>
                  ))}
                </div>
              ))}
              <div className="flex flex-wrap items-center gap-4">
                <Button asChild variant="primary" size="lg">
                  <Link href="/specimen">
                    Start a project <ArrowUpRight size={18} strokeWidth={1.5} />
                  </Link>
                </Button>
                <Button variant="secondary" disabled>
                  Disabled
                </Button>
              </div>
            </div>
          </Specimen>

          <Divider tone="soft" />

          <Specimen title="Icon buttons">
            <div className="flex flex-wrap items-center gap-4">
              <IconButton label="Open menu" variant="ghost">
                <Menu size={20} strokeWidth={1.5} />
              </IconButton>
              <IconButton label="Add item" variant="outline">
                <Plus size={20} strokeWidth={1.5} />
              </IconButton>
              <IconButton label="View more" variant="solid">
                <ArrowUpRight size={20} strokeWidth={1.5} />
              </IconButton>
            </div>
          </Specimen>

          <Divider tone="soft" />

          <Specimen title="Tags & badges">
            <div className="flex flex-wrap items-center gap-3">
              <Tag variant="quiet">Quiet</Tag>
              <Tag variant="solid">Solid</Tag>
              <Tag variant="sand">Sand</Tag>
              <Tag variant="olive">Olive</Tag>
              <Badge variant="quiet">Badge</Badge>
              <Badge variant="solid">Status</Badge>
            </div>
          </Specimen>

          <Divider tone="soft" />

          <Specimen title="Cards">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <Card variant="outline">
                <p className="text-base">Outline</p>
              </Card>
              <Card variant="raised">
                <p className="text-base">Raised</p>
              </Card>
              <Card variant="flat">
                <p className="text-base">Flat</p>
              </Card>
              <Card variant="inverse">
                <p className="text-base">Inverse</p>
              </Card>
            </div>
          </Specimen>
        </Container>
      </Section>

      <Section spacing="compact" tone="inverse">
        <Container>
          <Eyebrow rule tone="on-dark">
            Layout - EditorialSplit
          </Eyebrow>
          <EditorialSplit ratio="label" className="mt-8">
            <Eyebrow tone="on-dark">Label rail</Eyebrow>
            <p className="text-display-sm text-text-on-dark">
              Asymmetric editorial ratios reproduce the exported page compositions and collapse to a
              single column below the large breakpoint.
            </p>
          </EditorialSplit>
        </Container>
      </Section>
    </main>
  );
}
