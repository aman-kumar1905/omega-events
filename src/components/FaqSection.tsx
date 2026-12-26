import { FAQS } from '@/data/omegaContent'
import { LuxuryReveal } from '@/components/MotionPrimitives'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

export function FaqSection() {
  return (
    <section className="border-t border-[rgba(184,142,40,0.22)] bg-[#F2ECE1] py-16 text-[#1A1714] sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <LuxuryReveal className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#9D761B]">
              BEFORE WE MEET
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.1rem)] font-semibold leading-[1.08] text-[#1A1714]">
              Straight Answers Before We Meet
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C554B]">
              Honest timelines, travel zones, modular hiring, and how we price custom productions across Asansol, Durgapur, and Kolkata.
            </p>
          </LuxuryReveal>

          <LuxuryReveal delay={0.06} className="lg:col-span-8">
            <Accordion type="single" collapsible defaultValue={FAQS[0].id}>
              {FAQS.map((faq) => (
                <AccordionItem key={faq.id} value={faq.id}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </LuxuryReveal>
        </div>
      </div>
    </section>
  )
}
