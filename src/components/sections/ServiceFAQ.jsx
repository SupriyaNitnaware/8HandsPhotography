import Container from "@/components/common/Container"
import SectionHeading from "@/components/common/SectionHeading"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { faqs } from "@/data/services"

function ServiceFAQ() {
  return (
    <section className="bg-ivory py-20 md:py-28">
      <Container className="max-w-content">
        <SectionHeading
          eyebrow={faqs.eyebrow}
          title={faqs.title}
          align="center"
          className="mx-auto"
        />

        <Accordion type="single" collapsible className="mt-12">
          {faqs.items.map((faq, index) => (
            <AccordionItem key={faq.question} value={`item-${index}`}>
              <AccordionTrigger>{faq.question}</AccordionTrigger>
              <AccordionContent>{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </section>
  )
}

export default ServiceFAQ