import DiscordButton from './ui/DiscordButton';
import Reveal from './ui/Reveal';

export default function CTASection() {
	return (
		<section className="relative z-10 px-6 pb-24 md:px-10 md:pb-32">
			<div className="mx-auto max-w-4xl">
				<Reveal direction="scale">
					<div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#4f8cff]/20 via-purple-500/10 to-cyan-400/10 px-8 py-14 text-center backdrop-blur-sm md:px-16 md:py-20">
						<div className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full bg-cyan-400/20 blur-3xl" />
						<div className="pointer-events-none absolute -bottom-20 -right-20 h-56 w-56 rounded-full bg-purple-500/20 blur-3xl" />

						<p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300/90">
							Ready when you are
						</p>
						<h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
							Mulai persiapan ADA
							<br />
							bersama komunitas.
						</h2>
						<p className="mx-auto mt-5 max-w-xl text-base text-white/70 sm:text-lg">
							Gabung Discord, kenalan sama sesama calon partisipan, dan mulai latihan
							dari minggu ini. No pressure — just progress.
						</p>
						<div className="mt-10">
							<DiscordButton size="lg" label="Gabung Discord Sekarang" />
						</div>
					</div>
				</Reveal>
			</div>
		</section>
	);
}
