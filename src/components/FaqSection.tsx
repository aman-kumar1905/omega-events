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
    <section className="border-t border-[rgba(212,175,55,0.16)] bg-[#141419] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <LuxuryReveal className="lg:col-span-4">
            <h2 className="font-display text-[clamp(2.1rem,4vw,3.2rem)] font-semibold leading-[1.08] text-[#F7F3EB]">
              Straight Answers Before We Meet
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#B3AEA4]">
              Honest timelines, travel zones, modular hiring, and how we price custom productions across Asansol and Durgapur.
            </p>
          </LuxuryReveal>

          <LuxuryReveal delay={0.08} className="lg:col-span-8">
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
