<script lang="ts">
	import Seo from '$lib/seo/Seo.svelte';
	import { organizationJsonLd } from '$lib/seo/site';
</script>

<Seo
	title="NeuroCortex Ltd | AI Systems, Software & Cognitive Technology"
	description="NeuroCortex Ltd is an Irish technology company building AI systems, apps, websites and cognitive technology that help people think, learn and decide more clearly."
	jsonLd={organizationJsonLd}
/>

<section class="relative isolate overflow-hidden">
	<img
		src="/NCI-BackDrop.webp"
		alt=""
		width="1672"
		height="941"
		fetchpriority="high"
		class="absolute inset-0 -z-30 h-full w-full object-cover"
	/>

	<div class="absolute inset-0 -z-20 bg-slate-950/80"></div>

	<div
		class="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.18),transparent_30%),radial-gradient(circle_at_80%_20%,rgba(59,130,246,0.12),transparent_25%),radial-gradient(circle_at_50%_80%,rgba(168,85,247,0.10),transparent_30%)]"
	></div>

	<div class="mx-auto max-w-7xl px-6 pb-24 pt-12 sm:pt-12 lg:px-8 lg:pb-32 lg:pt-12">
		<div class="mx-auto max-w-7xl text-center rounded-3xl">
			<div class="flex justify-center">
				<div class="relative rounded-3xl">
					<div class="absolute inset-0 rounded-full bg-cyan-400/20 blur-3xl"></div>
					<img
						class="relative mx-auto h-84 w-84 object-contain md:hidden rounded-3xl"
						src="/NCIcon-SR.webp"
						alt="NeuroCortex logo"
						width="2041"
						height="2047"
					/>
					<img
						class="relative hidden h-48 w-auto sm:h-56 lg:h-94 md:block rounded-3xl"
						src="/NCI-banner.webp"
						alt="NeuroCortex Ltd"
						width="1010"
						height="337"
						fetchpriority="high"
					/>
				</div>
			</div>

			<p class="mt-8 text-xs font-semibold uppercase tracking-[0.35em] text-cyan-300">
			 EVOLUTION OF THOUGHT
			</p>

			<h1 class="mt-4 text-5xl max-w-4xl mx-auto font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
				Expanding what human intelligence is capable of.
			</h1>

			<p class="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
				NeuroCortex builds intelligent systems at the intersection of AI, cognitive
				technology, and human intelligence.
			</p>

			<p class="mt-4 text-sm font-medium tracking-wide text-slate-200 sm:text-base">
				AI Systems • Cognitive Technology • Human Intelligence
			</p>

			<div class="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
				<a
					href="#what-we-do"
					class="rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
				>
					What We Do
				</a>

				<a
					href="/projects"
					class="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10"
				>
					See Our Projects
				</a>
			</div>
		</div>
	</div>
</section>

<section id="what-we-do" class="relative isolate overflow-hidden py-24 sm:py-28">
	<img
		src="/NCI-BG-Sw-2.webp"
		alt=""
		width="1672"
		height="941"
		loading="lazy"
		class="pointer-events-none absolute inset-0 -z-30 h-full w-full object-cover"
	/>
	<div class="pointer-events-none absolute inset-0 -z-20 bg-slate-950/85"></div>
	<div
		class="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(56,189,248,0.08),transparent_25%),radial-gradient(circle_at_80%_30%,rgba(99,102,241,0.08),transparent_30%)]"
	></div>

	<div class="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
		<div class="mx-auto max-w-3xl text-center">
			<p class="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">
				Capabilities
			</p>

			<h2 class="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
				What NeuroCortex Does
			</h2>

			<p class="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
				NeuroCortex operates at the intersection of technology and human intelligence,
				building systems designed to support deeper thinking, clearer insight, and more
				informed decision making.
			</p>

			<p class="mx-auto mt-4 max-w-2xl text-base leading-8 text-slate-400">
				Rather than focusing purely on automation, we explore how intelligent systems can
				work alongside human cognition to expand what people and organisations are
				capable of.
			</p>
		</div>

		<div class="mt-16 grid gap-6 lg:grid-cols-3">
			<div
				class="rounded-3xl border border-white/10 bg-white/3 p-8 shadow-2xl shadow-cyan-950/10 backdrop-blur"
			>
				<p class="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300">
					Systems
				</p>

				<h3 class="mt-4 text-2xl font-semibold text-white">Cognitive Systems</h3>

				<p class="mt-5 text-base leading-8 text-slate-300">
					We design intelligent systems that support reflection, awareness, and
					structured thinking.
				</p>

				<p class="mt-4 text-base leading-8 text-slate-400">
					Our work explores how technology can interact with human cognition to support 
					deeper insight rather than simply automate tasks.
					These systems explore how artificial intelligence can assist with:
				</p>

				<ul class="mt-5 space-y-3 text-sm leading-7 text-slate-300">
					<li class="flex gap-3">
						<span class="mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan-300"></span>
						<span>Pattern Recognition in Thinking</span>
					</li>
					<li class="flex gap-3">
						<span class="mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan-300"></span>
						<span>Structured Reflection</span>
					</li>
					<li class="flex gap-3">
						<span class="mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan-300"></span>
						<span>Decision Clarity</span>
					</li>
					<li class="flex gap-3">
						<span class="mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan-300"></span>
						<span>Cognitive Insight</span>
					</li>
				</ul>
			</div>

			<div
				class="rounded-3xl border border-white/10 bg-white/3 p-8 shadow-2xl shadow-cyan-950/10 backdrop-blur"
			>
				<p class="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300">
					Engineering
				</p>

				<h3 class="mt-4 text-2xl font-semibold text-white">Software Engineering</h3>

				<p class="mt-5 text-base leading-8 text-slate-300">
					NeuroCortex designs and builds apps, websites and modern software systems
					that combine thoughtful architecture with emerging AI capabilities.
				</p>

				<p class="mt-4 text-base leading-8 text-slate-400">
					From AI-powered web apps like WiseWithin and mobile apps like Stillora to
					brand websites and digital platforms, our work focuses on reliable,
					well-designed products that people enjoy using.
				</p>

				<ul class="mt-5 space-y-3 text-sm leading-7 text-slate-300">
					<li class="flex gap-3">
						<span class="mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan-300"></span>
						<span>Web &amp; Mobile App Development</span>
					</li>
					<li class="flex gap-3">
						<span class="mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan-300"></span>
						<span>Website Design &amp; Build</span>
					</li>
					<li class="flex gap-3">
						<span class="mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan-300"></span>
						<span>Clean System Design</span>
					</li>
					<li class="flex gap-3">
						<span class="mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan-300"></span>
						<span>Practical AI Integration</span>
					</li>
					<li class="flex gap-3">
						<span class="mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan-300"></span>
						<span>Human-Centred Digital Experiences</span>
					</li>
				</ul>
			</div>

			<div
				class="rounded-3xl border border-white/10 bg-white/3 p-8 shadow-2xl shadow-cyan-950/10 backdrop-blur"
			>
				<p class="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300">
					Intelligence
				</p>

				<h3 class="mt-4 text-2xl font-semibold text-white">Human Development</h3>

				<p class="mt-5 text-base leading-8 text-slate-300">
					Technology alone does not create progress.
				</p>

				<p class="mt-4 text-base leading-8 text-slate-400">
					Real growth happens when human awareness, thinking, and decision making evolve alongside the tools we build.
					Through the work of founder Clinton Davis, NeuroCortex also explores how individuals can develop greater clarity,
					 awareness, and direction in their lives.
					This work focuses on helping people:
				</p>

				<ul class="mt-5 space-y-3 text-sm leading-7 text-slate-300">
					<li class="flex gap-3">
						<span class="mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan-300"></span>
						<span>Understand Their Thinking Patterns</span>
					</li>
					<li class="flex gap-3">
						<span class="mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan-300"></span>
						<span>Challenge Limiting Beliefs</span>
					</li>
					<li class="flex gap-3">
						<span class="mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan-300"></span>
						<span>Develop Clearer Decision Making</span>
					</li>
					<li class="flex gap-3">
						<span class="mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan-300"></span>
						<span>Greater Self-Awareness</span>
					</li>
					<li class="flex gap-3">
						<span class="mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan-300"></span>
						<span>Create Meaningful Personal Change</span>
					</li>
				</ul>
			</div>
		</div>
	</div>
</section>
