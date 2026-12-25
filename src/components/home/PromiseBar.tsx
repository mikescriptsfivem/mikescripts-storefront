import { Container } from '../ui/layout'

const PROMISES = ['Delivered to your Cfx.re account', 'Updates included', 'Install guide for every product', 'Help on Discord']

export function PromiseBar() {
  return (
    <div className="bg-accent-400 text-ink-950">
      <Container>
        <ul className="grid grid-cols-1 gap-x-8 gap-y-1 py-4 text-[15px] font-bold min-[420px]:grid-cols-2 lg:flex lg:justify-between">
          {PROMISES.map((promise) => (
            <li key={promise}>{promise}</li>
          ))}
        </ul>
      </Container>
    </div>
  )
}
