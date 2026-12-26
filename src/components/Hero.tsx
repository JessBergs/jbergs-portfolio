import { Mail, GraduationCap, Linkedin, Coffee } from 'lucide-react'
import { profile } from '../data/profile'

const Hero = () => {
  return (
    <section className="home__side" aria-labelledby="hero-title">
      <div className="hero-id">
        <img
          className="hero-photo"
          src={`${import.meta.env.BASE_URL}${profile.image.replace(/^\//, '')}`}
          alt={profile.name}
          width={462}
          height={456}
        />
        <h1 id="hero-title" className="hero-h1">
          {profile.name}
        </h1>

        <p
          className="hero-role text-[1.12rem] leading-[1.5]"
          style={{ color: 'var(--color-ink-soft)', fontFamily: 'var(--font-sans)' }}
        >
          {profile.role}
          <br />
          {/* The no-break space keeps "UK AISI" on one line. */}
          {profile.team.replace('UK AISI', 'UK\u00a0AISI')}
        </p>

        <ul
          className="hero-links flex list-none flex-col gap-3 p-0"
          style={{ color: 'var(--color-ink-mute)' }}
        >
          <li className="flex items-center gap-2 leading-none">
            <Mail size={18} aria-hidden="true" />
            <a
              href={`mailto:${profile.email}`}
              className="text-sm no-underline hover:underline"
              style={{ color: 'var(--color-ink)' }}
            >
              {profile.email}
            </a>
          </li>
          <li className="flex items-center gap-2 leading-none">
            <Linkedin size={18} aria-hidden="true" />
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm no-underline hover:underline"
              style={{ color: 'var(--color-ink)' }}
            >
              LinkedIn
            </a>
          </li>
          <li className="flex items-center gap-2 leading-none">
            <GraduationCap size={18} aria-hidden="true" />
            <a
              href={profile.scholar}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm no-underline hover:underline"
              style={{ color: 'var(--color-ink)' }}
            >
              Google Scholar
            </a>
          </li>
          <li className="flex items-center gap-2 leading-none">
            <Coffee size={18} aria-hidden="true" />
            <a
              href="/coffee-chat"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm no-underline hover:underline"
              style={{ color: 'var(--color-ink)' }}
            >
              Let&rsquo;s have a coffee chat!
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}

export default Hero
