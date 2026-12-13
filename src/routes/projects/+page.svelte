<script lang="ts">
	import Seo from '$lib/seo/Seo.svelte';
	import Icon from '$lib/components/Icon.svelte';
	import { SITE_URL } from '$lib/seo/site';

	type Project = {
		cat: string;
		badge: string;
		icon: string;
		color: string;
		logo: string;
		title: string;
		tagline: string;
		roleLabel: string;
		roleText: string;
		link: string;
		/** Optional QR code image (in /static) that opens the project on a phone. */
		qr?: string;
		qrLabel?: string;
	};

	const projects: Project[] = [
		{
			cat: 'product',
			badge: 'AI Product',
			icon: 'cpu',
			color: 'emerald',
			logo: '/WiseWithinLogo.webp',
			title: 'WiseWithin',
			tagline:
				'AI-powered journaling and self-reflection app. Write, reflect, and understand your patterns more clearly.',
			roleLabel: 'NeuroCortex Built',
			roleText:
				'Full-stack SaaS product. AI reflection engine, emotion tracking, guided assessments, and personal insight profiles.',
			link: 'https://wisewithin.app'
		},
		{
			cat: 'coaching',
			badge: 'Human Transformation',
			icon: 'flame',
			color: 'purple',
			logo: '/NewPhoenixLogoTrans 2.png',
			title: 'Clinton Davis Coaching',
			tagline:
				'Personal transformation programs helping people move from survival to freedom, in mind, body, and life.',
			roleLabel: 'NeuroCortex Built',
			roleText:
				'Brand platform, program architecture, and digital presence for the Phoenix coaching programs, Ashes to Infinite and Awaken to Freedom.',
			link: 'https://www.clintondavis.com'
		},
		{
			cat: 'client',
			badge: 'Client Work',
			icon: 'brain',
			color: 'red',
			logo: '/neomasculinity-logo.png',
			title: 'NeoMasculinity Solutions',
			tagline:
				'A global initiative empowering individuals with critical thinking, self-agency, and authentic leadership.',
			roleLabel: 'NeuroCortex Contributed',
			roleText:
				'Critical thinking program design and curriculum frameworks to help individuals separate fact from fiction in the digital age.',
			link: 'https://www.neomasculinity.solutions'
		},
		{
			cat: 'product',
			badge: 'Meditation App',
			icon: 'bell',
			color: 'amber',
			logo: '/stillora-logo.png',
			title: 'Stillora',
			tagline:
				'A calm, personal meditation app for your morning practice. Wake to a singing-bowl bell and begin in stillness.',
			roleLabel: 'NeuroCortex Built',
			roleText:
				'Android app with a gentle wake-up alarm, custom meditation sessions, voice recorder for affirmations, and Do Not Disturb integration.',
			link: 'https://stillora.neurocortex.net',
			qr: '/stillora-qr.svg',
			qrLabel: 'Scan to get the app'
		}
	];

	const projectsJsonLd = {
		'@context': 'https://schema.org',
		'@type': 'CollectionPage',
		name: 'NeuroCortex Ltd projects',
		url: `${SITE_URL}/projects`,
		isPartOf: { '@id': `${SITE_URL}/#website` },
		mainEntity: {
			'@type': 'ItemList',
			itemListElement: projects.map((p, i) => ({
				'@type': 'ListItem',
				position: i + 1,
				item: {
					'@type': 'CreativeWork',
					name: p.title,
					description: p.tagline,
					url: p.link,
					image: SITE_URL + encodeURI(p.logo),
					creator: { '@id': `${SITE_URL}/#organization` }
				}
			}))
		}
	};

	const badgeStyles: Record<string, string> = {
		cyan: 'bg-sky-400/10 text-sky-300 border border-sky-400/20',
		purple: 'bg-purple-400/10 text-purple-300 border border-purple-400/20',
		emerald: 'bg-emerald-400/10 text-emerald-300 border border-emerald-400/20',
		red: 'border text-[#df2f2f] bg-[#df2f2f]/10 border-[#df2f2f]/25',
		amber: 'border text-[#E3A857] bg-[#E3A857]/10 border-[#E3A857]/25'
	};

	const roleLabelStyles: Record<string, string> = {
		cyan: 'text-sky-300',
		purple: 'text-purple-300',
		emerald: 'text-emerald-300',
		red: 'text-[#df2f2f]',
		amber: 'text-[#E3A857]'
	};

	const dividerStyles: Record<string, string> = {
		cyan: 'border-sky-400/15',
		purple: 'border-purple-400/15',
		emerald: 'border-emerald-400/15',
		red: 'border-[#df2f2f]/20',
		amber: 'border-[#E3A857]/20'
	};

	const qrBorderStyles: Record<string, string> = {
		cyan: 'border-sky-300',
		purple: 'border-purple-300',
		emerald: 'border-emerald-300',
		red: 'border-[#df2f2f]',
		amber: 'border-[#E3A857]'
	};

	const cardBorderStyles: Record<string, string> = {
		cyan: 'border-sky-400/30 hover:border-sky-400/50',
		purple: 'border-purple-400/30 hover:border-purple-400/50',
		emerald: 'border-emerald-400/30 hover:border-emerald-400/50',
		red: 'border-[#df2f2f]/30 hover:border-[#df2f2f]/50',
		amber: 'border-[#E3A857]/30 hover:border-[#E3A857]/50'
	};

</script>

<Seo
	title="Projects | NeuroCortex Ltd: WiseWithin, Stillora and More"
	description="Projects built by NeuroCortex Ltd: WiseWithin AI journaling app, Stillora meditation app, Clinton Davis Coaching and NeoMasculinity Solutions."
	jsonLd={projectsJsonLd}
/>

<section class="relative isolate overflow-hidden">
	<div
		aria-hidden="true"
		class="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_18%,rgba(56,189,248,0.17),transparent_34%),radial-gradient(circle_at_78%_24%,rgba(99,102,241,0.17),transparent_30%),radial-gradient(circle_at_50%_78%,rgba(14,116,144,0.15),transparent_44%)]"
	></div>

	<div class="mx-auto w-full max-w-5xl px-6 py-24 sm:px-8 sm:py-28 xl:w-[90%] xl:max-w-none">
		<!-- Page header -->
		<div class="mx-auto max-w-3xl text-center">
			<p class="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">Our Work</p>
			<h1 class="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-6xl">Projects</h1>
			<p class="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
				Apps, websites and AI products built by NeuroCortex, at the intersection of AI engineering,
				cognitive technology and human transformation.
			</p>
		</div>

		<!-- Project cards -->
		<div class="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
			{#each projects as project (project.title)}
				<div
					class="flex flex-col rounded-3xl border bg-white/3 p-8 shadow-2xl shadow-slate-950/30 backdrop-blur transition-colors duration-300 hover:bg-white/5 {cardBorderStyles[project.color]}"
				>
					<!-- Badge -->
					<span
						class="inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide whitespace-nowrap {badgeStyles[project.color]}"
					>
						<Icon name={project.icon} class="size-3.5" />
						{project.badge}
					</span>

					<!-- Logo -->
					<div class="mt-6 flex h-24 items-center justify-center">
						<img
							src={project.logo}
							alt="{project.title} logo"
							width="240"
							height="96"
							loading="lazy"
							class="h-full w-auto max-w-60 object-contain"
						/>
					</div>

					<!-- Title -->
					<h2 class="mt-5 text-xl font-semibold text-white">{project.title}</h2>

					<!-- Tagline -->
					<p class="mt-3 text-sm leading-7 text-slate-300">{project.tagline}</p>

					<!-- Divider -->
					<div class="my-6 border-t {dividerStyles[project.color]}"></div>

					<!-- Role -->
					<p class="text-xs font-semibold uppercase tracking-[0.15em] {roleLabelStyles[project.color]}">
						{project.roleLabel}
					</p>
					<p class="mt-2 flex-1 text-sm leading-7 text-slate-400">{project.roleText}</p>

					<!-- QR code (optional) -->
					{#if project.qr}
						<div class="mt-6 flex items-center gap-4">
							<img
								src={project.qr}
								alt="QR code for {project.title}"
								class="h-24 w-24 rounded-2xl border-2 {qrBorderStyles[project.color]}"
								width="96"
								height="96"
							/>
							<p class="text-xs leading-5 text-slate-400">{project.qrLabel}</p>
						</div>
					{/if}

					<!-- Link -->
					<a
						href={project.link}
						target="_blank"
						rel="noopener noreferrer"
						class="mt-6 inline-flex items-center gap-1.5 text-sm font-medium no-underline transition-colors
							{project.color === 'cyan'
							? 'text-sky-300 hover:text-sky-200'
							: project.color === 'purple'
								? 'text-purple-300 hover:text-purple-200'
								: project.color === 'red'
									? 'text-[#df2f2f] hover:text-[#e85555]'
									: project.color === 'amber'
										? 'text-[#E3A857] hover:text-[#f0c27f]'
										: 'text-emerald-300 hover:text-emerald-200'}"
					>
						Visit {project.title}<span class="sr-only"> (opens in a new tab)</span>
						<Icon name="arrow-up-right" class="size-4" />
					</a>
				</div>
			{/each}
		</div>
	</div>
</section>
