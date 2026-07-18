import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

const highlights = [
	{
		value: '100+',
		label: 'Calon partisipan terhubung',
	},
	{
		value: '4',
		label: 'Jenis sesi persiapan ADA',
	},
	{
		value: '24/7',
		label: 'Diskusi & sharing di Discord',
	},
];

export default function AboutSection() {
	return (
		<section id="about" className="relative z-10 px-6 py-24 md:px-10 md:py-32">
			<div className="mx-auto max-w-6xl">
				<Reveal>
					<SectionHeading
						eyebrow="Tentang Komunitas"
						title="Tempat belajar bareng menuju Apple Developer Academy"
						description="ADA Community hadir untuk para calon partisipan yang ingin masuk Apple Developer Academy. Kami saling support lewat sesi terstruktur dan diskusi terbuka — tanpa gatekeeping, tanpa tekanan berlebihan."
					/>
				</Reveal>

				<div className="mt-16 grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-center">
					<Reveal direction="left" className="space-y-5 text-base leading-relaxed text-white/70 sm:text-lg">
						<p>
							Seleksi ADA butuh lebih dari sekadar hafal materi. Kamu perlu terbiasa
							dengan online test, percaya diri saat interview, aktif di group
							discussion, dan nyaman coding bareng orang lain.
						</p>
						<p>
							Di sini, semua itu dilatih secara rutin. Mentor sesama partisipan,
							alumni, dan senior berbagi pengalaman nyata supaya kamu punya gambaran
							jelas sebelum hari H.
						</p>
					</Reveal>

					<div className="grid gap-4 sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-3">
						{highlights.map((item, index) => (
							<Reveal key={item.label} delay={index * 100} direction="right">
								<div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-center backdrop-blur-sm md:text-left lg:text-center">
									<p className="text-3xl font-bold text-white">{item.value}</p>
									<p className="mt-1 text-sm text-white/60">{item.label}</p>
								</div>
							</Reveal>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
