import type { APIRoute } from 'astro';

// Search engines and AI assistants are welcome: the point of the site is to be found.
export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const review = Boolean(process.env.SITE_NOINDEX);
  const body = review
    ? 'User-agent: *\nDisallow: /\n'
    : [
        'User-agent: *',
        'Allow: /',
        '',
        '# AI search and answer engines',
        ...['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended'].flatMap((bot) => [
          `User-agent: ${bot}`,
          'Allow: /',
          '',
        ]),
        `Sitemap: ${new URL(`${base}/sitemap-index.xml`, site).href}`,
        '',
      ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
