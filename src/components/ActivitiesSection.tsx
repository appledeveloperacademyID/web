import GlassCard from './ui/GlassCard';
import SectionHeading from './ui/SectionHeading';

const activities = [
	{
		title: 'Online Test Practice',
		description:
			'Simulasi tes seleksi ADA — logika, problem solving, dan soal teknis. Latihan bareng biar kamu terbiasa dengan format dan tekanan waktu.',
		icon: (
			<svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
				<path
					d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"
					stroke="currentColor"
					strokeWidth="1.5"
					strokeLinecap="round"
				/>
				<rect x="9" y="3" width="6" height="4" rx="1" stroke="currentColor" strokeWidth="1.5" />
				<path d="M9 12h6M9 16h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
			</svg>
		),
		tag: 'Weekly',
	},
	{
		title: 'Mock Interview',
		description:
			'Latihan interview teknis dan soft skill ala seleksi ADA. Feedback langsung dari sesama partisipan dan senior supaya jawabanmu lebih tajam.',
		icon: (
			<svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
				<path
					d="M8 10h.01M12 10h.01M16 10h.01M9 16h6a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2Z"
					stroke="currentColor"
					strokeWidth="1.5"
					strokeLinecap="round"
				/>
			</svg>
		),
		tag: 'Bi-weekly',
	},
	{
		title: 'Group Discussion',
		description:
			'Sesi GD dengan topik aktual — kolaborasi, leadership, dan critical thinking. Persis seperti yang kamu temui di tahap seleksi ADA.',
		icon: (
			<svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
				<path
					d="M17 8h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2v3l-4-3H9a2 2 0 0 1-2-2v-1M7 16H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2"
					stroke="currentColor"
					strokeWidth="1.5"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
			</svg>
		),
		tag: 'Weekly',
	},
	{
		title: 'Coding Together',
		description:
			'Pair programming & project mini bareng — Swift, iOS, dan problem solving. Bangun portofolio kecil sambil belajar dari teman sefrekuensi.',
		icon: (
			<svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
				<path
					d="m16 18 6-6-6-6M8 6l-6 6 6 6"
					stroke="currentColor"
					strokeWidth="1.5"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
			</svg>
		),
		tag: 'Open session',
	},
];

export default function ActivitiesSection() {
	return (
		<section id="activities" className="relative z-10 px-6 py-24 md:px-10 md:py-32">
			<div className="mx-auto max-w-6xl">
				<SectionHeading
					eyebrow="Kegiatan"
					title="Semua yang kamu butuhkan untuk siap seleksi ADA"
					description="Empat pilar persiapan yang kami jalankan rutin. Pilih sesi yang paling kamu butuhkan, atau ikuti semuanya untuk persiapan maksimal."
				/>

				<div className="mt-16 grid gap-5 sm:grid-cols-2">
					{activities.map((activity) => (
						<GlassCard key={activity.title} className="group">
							<div className="flex items-start justify-between gap-4">
								<div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400/20 to-purple-500/20 text-cyan-200 ring-1 ring-white/10">
									{activity.icon}
								</div>
								<span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/60">
									{activity.tag}
								</span>
							</div>
							<h3 className="mt-5 text-xl font-semibold text-white">{activity.title}</h3>
							<p className="mt-3 text-sm leading-relaxed text-white/65 sm:text-base">
								{activity.description}
							</p>
						</GlassCard>
					))}
				</div>
			</div>
		</section>
	);
}
