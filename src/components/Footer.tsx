import { profile } from '../data/profile'

const Footer = () => {
  const year = new Date().getFullYear()
  return (
    <footer
      id="contact"
      className="mt-16 px-6 py-8 text-center text-[0.78rem] md:px-8"
      style={{ color: 'var(--color-ink-mute)' }}
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-4 md:justify-between">
        <p className="m-0">© {year} Jessica Bergs</p>
        <p className="m-0 flex flex-wrap items-center gap-4">
          <a
            href={`mailto:${profile.email}`}
            className="no-underline hover:underline"
            style={{ color: 'var(--color-ink-mute)' }}
          >
            Contact
          </a>
          <a
            href="/llms.txt"
            className="no-underline hover:underline"
            style={{ color: 'var(--color-ink-mute)' }}
          >
            Plain-text version (llms.txt)
          </a>
        </p>
      </div>
    </footer>
  )
}

export default Footer
