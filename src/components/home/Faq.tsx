import { site } from '../../config/site'
import { ChevronDownIcon } from '../ui/icons'
import { RichText } from '../ui/RichText'

export function FaqList() {
  return (
    <div className="divide-y divide-ink-700 border-y border-ink-700">
      {site.faq.map((item) => (
        <details key={item.question} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left text-lg font-medium text-white transition-colors hover:text-accent-300">
            {item.question}
            <ChevronDownIcon size={20} className="shrink-0 text-mist-500 transition-transform duration-300 group-open:rotate-180" />
          </summary>
          <div className="-mt-1 max-w-3xl space-y-3 pb-7 text-[15px] leading-relaxed text-mist-400">
            {item.answer.map((paragraph) => (
              <p key={paragraph}>
                <RichText text={paragraph} />
              </p>
            ))}
          </div>
        </details>
      ))}
    </div>
  )
}
