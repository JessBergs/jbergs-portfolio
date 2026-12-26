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
          {/* Not shown on the page: this is how agents and screen readers find the file. */}
          <a href="/llms.txt" className="sr-only" tabIndex={-1}>
            Plain-text version of this site (llms.txt)
          </a>
        </p>
      </div>
    </footer>
  )
}

export default Footer
