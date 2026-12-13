/** Site-wide facts used for SEO tags, structured data, sitemap and llms.txt. */
export const SITE_URL = 'https://neurocortex.net';
export const SITE_NAME = 'NeuroCortex Ltd';
export const DEFAULT_DESCRIPTION =
	'NeuroCortex Ltd is an Irish technology company building AI systems, apps, websites and cognitive technology that help people think, learn and decide more clearly.';
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;

/** Public pages, for the sitemap. Add new routes here. */
export const PAGES = [
	{ path: '/', priority: '1.0' },
	{ path: '/about', priority: '0.8' },
	{ path: '/projects', priority: '0.9' },
	{ path: '/contact', priority: '0.6' }
];

export const organizationJsonLd = {
	'@context': 'https://schema.org',
	'@graph': [
		{
			'@type': 'Organization',
			'@id': `${SITE_URL}/#organization`,
			name: SITE_NAME,
			alternateName: 'NeuroCortex',
			url: SITE_URL,
			logo: `${SITE_URL}/icon-512.png`,
			image: OG_IMAGE,
			description: DEFAULT_DESCRIPTION,
			email: 'clinton@neurocortex.net',
			contactPoint: {
				'@type': 'ContactPoint',
				email: 'clinton@neurocortex.net',
				contactType: 'customer support',
				url: `${SITE_URL}/contact`
			},
			address: { '@type': 'PostalAddress', addressCountry: 'IE' },
			founder: { '@type': 'Person', name: 'Clinton Davis', url: 'https://www.clintondavis.com' },
			knowsAbout: [
				'Artificial intelligence',
				'Software engineering',
				'Web application development',
				'Mobile app development',
				'Website design and development',
				'Cognitive technology',
				'Human development',
				'self-development',
				'personal growth',
				'mental health',
				'wellness',
				'wellbeing',
				'self-improvement',
				'self-help',
				'self-development',
				'self-improvement',
				'self-help'
			]
		},
		{
			'@type': 'WebSite',
			'@id': `${SITE_URL}/#website`,
			url: SITE_URL,
			name: SITE_NAME,
			publisher: { '@id': `${SITE_URL}/#organization` },
			inLanguage: 'en'
		}
	]
};

/** Serialise JSON-LD safely for a <script> tag. */
export function jsonLdScript(data: unknown): string {
	return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
}
