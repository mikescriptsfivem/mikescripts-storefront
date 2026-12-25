import { Container } from '../ui/layout'
import { RichText } from '../ui/RichText'

const STEPS = [
  {
    title: 'Log in with Cfx.re',
    text: 'Use the account that owns your server’s license key. That is where your purchase goes.',
  },
  {
    title: 'Pay on Tebex',
    text: 'Your card details stay with Tebex. We never see them.',
  },
  {
    title: 'Get it from Keymaster',
    text: 'Your files are waiting in the [Cfx.re Portal](https://portal.cfx.re), and so is every update.',
  },
  {
    title: 'Follow the guide',
    text: 'Each product has a [step-by-step install guide](/docs) with the exact lines to paste.',
  },
]

export function AfterCheckout() {
  return (
    <section aria-labelledby="after-heading" className="bg-black pb-20 pt-[calc(5rem+4.5vw)] sm:pb-24 sm:pt-[calc(6rem+4.5vw)]">
      <Container>
        <h2 id="after-heading" className="font-display text-5xl text-white sm:text-6xl lg:text-7xl">
          From checkout to your city
        </h2>
        <ol className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <li key={step.title} className="flex gap-5 lg:block">
              <span aria-hidden="true" className="w-14 shrink-0 font-display text-8xl text-accent-400 lg:text-9xl">
                {index + 1}
              </span>
              <div className="lg:mt-5">
                <h3 className="font-display text-3xl text-white">{step.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-mist-300">
                  <RichText text={step.text} />
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
