export const SITE_URL = 'https://www.jbergs.eu'

// Who Jess is, in one place. The hero, the About section, the page metadata,
// the JSON-LD and /llms.txt all read this, so people and agents get the same facts.
export const profile = {
  name: 'Jess Bergs',
  alternateName: 'Jessica Bergs',
  role: 'R&D Engineering Lead',
  team: 'Human-AI Interaction @ UK AISI, Research Unit',
  email: 'hello@jbergs.eu',
  image: '/images/profile.png',
  linkedin: 'https://www.linkedin.com/in/jbergs/',
  scholar: 'https://scholar.google.com/citations?user=jUpxHmsAAAAJ&hl=en',
  // One string per paragraph. Write links as [text](url).
  about: [
    "I'm an engineering lead at the [UK AI Security Institute](https://www.aisi.gov.uk/) for our human-in-the-loop research tools, enabling our scientists to run their empirical research experiments at scale.",
    'Currently, my independent research focuses on how we can design for effective scalable human oversight.',
    'My career so far has been in R&D and public sector innovation, from EU Horizon projects to Explainable AI at BBC R&D and since 2024 technical AI safety in the British government.',
    "I'm mentoring at BlueDot Impact's [Technical AI Safety Project](https://bluedot.org/courses/technical-ai-safety-project) programme and the [SPAR](https://sparai.org/) and [Pivotal](https://www.pivotal-research.org/mentors/profile/jess-bergs) research fellowships, and do occasional career advising with [80,000 Hours](https://80000hours.org/).",
    'Outside of work, I design and playtest board games!',
  ],
  // The rest appears only in the JSON-LD.
  jobTitle: 'R&D Engineering Lead, Creative Technologist, Software Engineer',
  worksFor: { name: 'UK AI Security Institute', url: 'https://www.aisi.gov.uk/' },
  alumniOf: 'Glasgow School of Art',
  knowsAbout: [
    'Human-AI Interaction',
    'Scalable Human Oversight',
    'AI Security',
    'UX Engineering',
    'Research Tooling',
    'Explainable AI',
    'HCI',
  ],
}
