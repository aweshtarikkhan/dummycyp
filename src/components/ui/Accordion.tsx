import { cn } from "@/lib/cn";

interface AccordionItem {
  id: string;
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
  className?: string;
}

export default function Accordion({ items, className }: AccordionProps) {
  return (
    <div className={cn("divide-y divide-neutral-200 rounded-card border border-neutral-200", className)}>
      {items.map((item) => (
        <details key={item.id} className="group">
          <summary className="flex cursor-pointer items-center justify-between px-5 py-4 text-sm font-medium text-neutral-800 hover:bg-neutral-50 transition-colors list-none [&::-webkit-details-marker]:hidden">
            <span>{item.question}</span>
            <svg
              className="h-4 w-4 shrink-0 text-neutral-500 transition-transform group-open:rotate-180"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </summary>
          <div className="px-5 pb-4 text-sm text-neutral-600 leading-relaxed">
            {item.answer}
          </div>
        </details>
      ))}
    </div>
  );
}
