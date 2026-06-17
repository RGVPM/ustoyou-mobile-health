"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import type { FAQ } from "@/data/services";

/**
 * Accessible FAQ accordion. The same Q&A copy is emitted as FAQPage JSON-LD by
 * the page (see lib/jsonld), so this is the human-facing, semantic rendering.
 */
export function FAQAccordion({ faqs }: { faqs: FAQ[] }) {
  return (
    <Accordion.Root type="single" collapsible className="divide-y divide-[var(--color-line)] border-y border-[var(--color-line)]">
      {faqs.map((item, i) => (
        <Accordion.Item key={i} value={`item-${i}`}>
          <Accordion.Header>
            <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 py-5 text-left">
              <span className="t-h3 !text-[1.15rem] !font-semibold text-[var(--color-ink)]">
                {item.q}
              </span>
              <Plus
                className="h-5 w-5 shrink-0 text-[var(--color-primary)] transition-transform duration-300 group-data-[state=open]:rotate-45"
                aria-hidden
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="overflow-hidden data-[state=open]:animate-[accordion-down_0.25s_ease] data-[state=closed]:animate-[accordion-up_0.2s_ease]">
            <p className="t-body pb-5 pr-9 text-[var(--color-ink-soft)]">{item.a}</p>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
