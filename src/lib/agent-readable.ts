// The machine-readable versions of the homepage, built from the same data the
// page renders: JSON-LD for the <head> (see prerender.tsx) and /llms.txt, the
// whole site as one Markdown file (see vite.config.ts).
import eventsData from '../data/events.json'
import { profile, SITE_URL } from '../data/profile'
import projectsData from '../data/projects.json'
import type { Event } from '../types/Event'
import type { Project } from '../types/Project'
import { isoStart, splitEvents, todayIso } from './events'

const projects: Project[] = projectsData
const events: Event[] = eventsData

const roleOf = (e: Event) => `${e.role}${e.with ? ` with ${e.with}` : ''}`

export const jsonLd = () => {
  const personId = `${SITE_URL}/#jess`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'ProfilePage', url: `${SITE_URL}/`, mainEntity: { '@id': personId } },
      {
        '@type': 'Person',
        '@id': personId,
        name: profile.name,
        alternateName: profile.alternateName,
        jobTitle: profile.jobTitle,
        worksFor: { '@type': 'GovernmentOrganization', ...profile.worksFor },
        url: `${SITE_URL}/`,
        image: `${SITE_URL}${profile.image}`,
        email: profile.email,
        sameAs: [profile.linkedin, profile.scholar],
        knowsAbout: profile.knowsAbout,
        alumniOf: { '@type': 'EducationalOrganization', name: profile.alumniOf },
      },
      {
        '@type': 'ItemList',
        name: `Selected work by ${profile.name}`,
        itemListElement: projects.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'CreativeWork',
            name: p.title.trim(),
            description: p.description,
            url: p.link,
            temporal: p.year,
            keywords: p.categories,
          },
        })),
      },
      ...events.map((e) => ({
        '@type': 'Event',
        name: e.title,
        description: `${profile.name}'s role: ${roleOf(e)}`,
        startDate: isoStart(e),
        endDate: e.endDate?.slice(0, 7),
        location: e.place,
        organizer: e.org && { '@type': 'Organization', name: e.org },
        url: e.link,
      })),
    ],
  }
}

const mdLink = (title: string, url?: string) => (url ? `[${title.trim()}](${url})` : title.trim())

const projectLine = (p: Project) => {
  const facts = [p.year, p.categories?.join(', ')].filter(Boolean).join('; ')
  return `- ${mdLink(p.title, p.link)}${facts ? ` (${facts})` : ''}: ${p.description}`
}

const eventLine = (e: Event) => {
  const dates = e.endDate ? `${isoStart(e)} to ${e.endDate.slice(0, 7)}` : isoStart(e)
  const details = [roleOf(e), e.org, e.place, e.note].filter(Boolean).join(', ')
  return `- ${dates}: ${mdLink(e.title, e.link)}. ${details}`
}

export const llmsTxt = () => {
  const today = todayIso()
  const { upcoming, past } = splitEvents(events, today)
  // Only list pages the homepage links to: some pages are unlisted on purpose.
  return `# ${profile.name}

> ${profile.role}. ${profile.team}.

This is all of ${SITE_URL}/ in one file: about, contact, upcoming events, selected work and past events. It was generated on ${today}, so check event dates against today's date.

## About

${profile.about.join('\n\n')}

## Contact and links

- Email: ${profile.email}
- ${mdLink('Website', `${SITE_URL}/`)}
- ${mdLink('LinkedIn', profile.linkedin)}
- ${mdLink('Google Scholar', profile.scholar)}
- ${mdLink('Book a coffee chat', `${SITE_URL}/coffee-chat/`)}

## Upcoming

${upcoming.map(eventLine).join('\n') || 'Nothing scheduled.'}

## Selected work

${projects.map(projectLine).join('\n')}

## Past talks, conferences & events

${past.map(eventLine).join('\n')}
`
}
