import type { APIRoute } from 'astro';
import { site as me } from '../data/site';
import { bio, clients, experience } from '../data/about';
import { pieces } from '../data/fashion';
import { films, marks, plates } from '../data/work';

// llms.txt: a plain summary for AI assistants that answer questions about him.
export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const url = (p = '') => new URL(`${base}/${p}`, site).href;
  const body = `# ${me.name} — ${me.person}

> ${me.roles.join(', ')} based in ${me.location}. ${bio.en}

## Sections
- [Fashion](${url('fashion/')}): ${pieces.length} garment and accessory designs (hoodies, tees, jackets, sneakers, boots, leather bags).
- [Art](${url('art/')}): ${plates.length} airbrush-style illustration plates.
- [Visuals](${url('visuals/')}): ${films.length} music visualizers (2024–2025).
- [Typography](${url('typography/')}): ${marks.length} custom logotypes for clothing brands, esports teams and creators.
- [About](${url('aboutme/')}): bio, clients, experience and contact.
- Spanish version: ${url('es/')}

## Clients
${clients.map((c) => `- ${c.name} (${c.what.en})`).join('\n')}

## Experience
${experience.map((e) => `- ${e.org}, ${e.when.en}: ${e.what.en}`).join('\n')}

## Contact
- Email: ${me.email}
- WhatsApp: ${me.whatsappDisplay}
${me.socials.map((x) => `- ${x.label}: ${x.href}`).join('\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
