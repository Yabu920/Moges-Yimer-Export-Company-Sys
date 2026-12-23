import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface AccordionEntry {
  id: string;
  kicker?: string;
  title: string;
  content: string;
}

interface AccordionProps {
  entries: AccordionEntry[];
  allowMultiple?: boolean;
}

export function Accordion({ entries, allowMultiple = false }: AccordionProps) {
  const [openIds, setOpenIds] = useState<string[]>(entries[0] ? [entries[0].id] : []);

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      const isOpen = prev.includes(id);
      if (isOpen) {
        return prev.filter((item) => item !== id);
      }
      return allowMultiple ? [...prev, id] : [id];
    });
  };

  return (
    <div className="divide-y divide-border-cool border border-border-cool rounded-sm bg-white">
      {entries.map((entry) => {
        const isOpen = openIds.includes(entry.id);
        const buttonId = `accordion-btn-${entry.id}`;
        const panelId = `accordion-panel-${entry.id}`;

        return (
          <div key={entry.id}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(entry.id)}
                className="w-full px-6 py-5 flex items-start justify-between gap-4 text-left hover:bg-surface-cool/70 transition-colors cursor-pointer"
              >
                <div className="space-y-1">
                  {entry.kicker ? (
                    <span className="block text-[11px] font-semibold tracking-[0.08em] uppercase text-emerald-brand">
                      {entry.kicker}
                    </span>
                  ) : null}
                  <span className="block font-display text-[22px] leading-[1.25] font-medium text-forest">
                    {entry.title}
                  </span>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-ink-muted shrink-0 mt-1 transition-transform duration-150 ${
                    isOpen ? 'rotate-180 text-emerald-brand' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            {isOpen ? (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="px-6 pb-6 pt-1 text-[15px] leading-[1.7] text-ink-muted max-w-[70ch]"
              >
                {entry.content}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
