import { profile } from '../data/profile'

/** Turns [text](url) in the profile copy into links. */
const withLinks = (text: string) =>
  text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (!link) return part
    return (
      <a key={i} href={link[2]} target="_blank" rel="noopener noreferrer">
        {link[1]}
      </a>
    )
  })

const About = () => {
  return (
    <section id="about" className="relative isolate flex flex-col">
      <h2 className="section-h2 mb-6">Hi, there!</h2>
      <div className="about-copy">
        {profile.about.map((paragraph) => (
          <p key={paragraph}>{withLinks(paragraph)}</p>
        ))}
      </div>
    </section>
  )
}

export default About
