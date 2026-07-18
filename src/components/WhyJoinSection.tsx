import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

const reasons = [
	{
		title: 'Belajar dari pengalaman nyata',
		description:
			'Tips dan insight dari partisipan aktif, alumni, dan senior yang sudah melewati proses seleksi ADA.',
	},
	{
		title: 'Lingkungan supportif, zero toxic',
		description:
			'Semua level skill diterima. Fokus kami: saling bantu naik level, bukan saling jatuhin.',
	},
	{
		title: 'Struktur yang jelas',
		description:
			'Jadwal sesi, materi, dan channel Discord terorganisir — kamu tinggal fokus belajar.',
	},
	{
		title: 'Gratis & terbuka',
		description:
			'Komunitas ini untuk siapa pun yang serius mau masuk ADA. Tanpa biaya, tanpa syarat aneh.',
	},
];

export default function WhyJoinSection() {
	return (
		<section className="relative z-10 px-6 py-24 md:px-10 md:py-32">
			<div className="mx-auto max-w-6xl">
				<Reveal direction="scale">
					<div className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-8 backdrop-blur-sm md:p-12">
						<SectionHeading
							eyebrow="Kenapa Join?"
							title="Komunitas yang bikin kamu lebih percaya diri"
							description="Bukan cuma tempat nanya-nanya. Ini ekosistem belajar aktif untuk generasi muda yang mau grow bareng menuju Apple Developer Academy."
						/>

						<div className="mt-14 grid gap-6 sm:grid-cols-2">
							{reasons.map((reason, index) => (
								<Reveal key={reason.title} delay={120 + index * 80} direction="up">
									<div className="flex gap-4">
										<span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cyan-400/15 text-sm font-bold text-cyan-300">
											{index + 1}
										</span>
										<div>
											<h3 className="font-semibold text-white">{reason.title}</h3>
											<p className="mt-2 text-sm leading-relaxed text-white/65 sm:text-base">
												{reason.description}
											</p>
										</div>
									</div>
								</Reveal>
							))}
						</div>
					</div>
				</Reveal>
			</div>
		</section>
	);
}
