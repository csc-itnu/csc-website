import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQ } from "@/lib/site";

export const Faq = () => (
  <Accordion className="gap-2">
    {FAQ.map(({ question, answer }) => (
      <AccordionItem
        key={question}
        value={question}
        className="bg-card border-0 px-5"
      >
        <AccordionTrigger className="font-heading min-h-16 items-center py-4 text-2xl leading-none font-normal hover:no-underline">
          {question}
        </AccordionTrigger>
        <AccordionContent className="text-muted-foreground max-w-prose pb-5 text-base">
          {answer}
        </AccordionContent>
      </AccordionItem>
    ))}
  </Accordion>
);
