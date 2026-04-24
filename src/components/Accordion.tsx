import { useState } from "react";

interface AccordionItem {
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
}

export default function Accordion({ items }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="w-full">
      {items.map((item, index) => (
        <div key={index} className="border-b border-white/10 py-3">
          <button
            type="button"
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            className="web-headline text-text-primary-default flex w-full items-center justify-between gap-4 text-left outline-none"
          >
            <span>{item.question}</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-white/60 size-4 shrink-0 transition-transform duration-200"
              style={{ transform: openIndex === index ? "rotate(180deg)" : "rotate(0deg)" }}
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
          {openIndex === index && (
            <div className="web-callout text-text-label pt-2">
              {item.answer}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
