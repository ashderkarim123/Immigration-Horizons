import { ArrowRight } from "lucide-react";

import { Card, CardBody, CardTitle } from "@/components/ui/card";
import { Section, SectionHeading } from "@/components/ui/section";
import { caseCategories } from "@/lib/content/services";

/**
 * Closes a blog article with the service pages behind it. Analytics showed
 * readers arriving on articles and leaving without visiting any service page,
 * because the article body linked to none. Server component, no client JS.
 */
export function RelatedServices() {
  return (
    <Section tone="tint" space="compact">
      <SectionHeading
        eyebrow="Our services"
        title="Preparing an employment-based petition?"
        description="Immigration Horizons prepares petitions, evidence and supporting documents. We are an immigration consulting practice, not a law firm."
      />
      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {caseCategories.map((category) => (
          <li key={category.slug} className="flex">
            <Card href={`/services/${category.slug}`} className="group flex h-full w-full flex-col gap-3">
              <CardTitle className="text-xl">{category.name}</CardTitle>
              <CardBody className="text-sm">{category.tagline}</CardBody>
              <span className="text-navy-700 group-hover:text-navy-900 mt-auto inline-flex items-center gap-1.5 pt-2 font-sans text-sm font-semibold">
                See how we help <ArrowRight size={15} aria-hidden />
              </span>
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  );
}
