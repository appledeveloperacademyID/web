import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

const activities = [
	{
		tag: 'Weekly',
		title: 'Online Test Practice',
		description:
			'Simulasi tes seleksi ADA — logika, problem solving, dan soal teknis. Latihan bareng biar kamu terbiasa dengan format dan tekanan waktu.',
		image: '/gallery/online-test-1.jpg',
		imageAlt: 'Sesi latihan online test bersama laptop',
		secondaryImage: '/gallery/online-test-2.jpg',
		secondaryAlt: 'Drill soal seleksi ADA',
	},
	{
		tag: 'Bi-weekly',
		title: 'Mock Interview',
		description:
			'Latihan interview teknis dan soft skill ala seleksi ADA. Feedback langsung dari sesama partisipan dan senior supaya jawabanmu lebih tajam.',
		image: '/gallery/mock-interview-1.jpg',
		imageAlt: 'Persiapan mock interview seleksi ADA',
	},
	{
		tag: 'Weekly',
		title: 'Group Discussion',
		description:
			'Sesi FGD & LGD dengan topik aktual — kolaborasi, leadership, dan critical thinking. Persis seperti yang kamu temui di tahap seleksi ADA.',
		image: '/gallery/fgd-1.jpg',
		imageAlt: 'Diskusi kelompok FGD antar partisipan',
		secondaryImage: '/gallery/fgd-2.jpg',
		secondaryAlt: 'Latihan leadership group discussion',
	},
	{
		tag: 'Open session',
		title: 'Coding Together',
		description:
			'Pair programming & project mini bareng — Swift, iOS, dan problem solving. Bangun portofolio kecil sambil belajar dari teman sefrekuensi.',
		image: '/gallery/coding-together.jpg',
		imageAlt: 'Coding together bersama sesama partisipan',
		secondaryImage: '/gallery/programming-1.jpg',
		secondaryAlt: 'Sesi programming dan coding practice',
	},
];

export default function ActivitiesSection() {
	return (
		<section id="activities" className="relative z-10 px-6 py-24 md:px-10 md:py-32">
			<div className="mx-auto max-w-6xl">
				<Reveal>
					<SectionHeading
						eyebrow="Kegiatan"
						title="Semua yang kamu butuhkan untuk siap seleksi ADA"
						description="Empat pilar persiapan yang kami jalankan rutin. Tiap sesi punya foto suasana nyata — supaya kamu tahu seperti apa belajar bareng di komunitas."
					/>
				</Reveal>

				<div className="mt-20 space-y-24 md:mt-28 md:space-y-32">
					{activities.map((activity, index) => {
						const imageOnRight = index % 2 === 0;

						return (
							<article
								key={activity.title}
								className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
									imageOnRight ? '' : 'lg:[&>*:first-child]:order-2'
								}`}
							>
								<Reveal
									direction={imageOnRight ? 'left' : 'right'}
									className="max-w-xl"
								>
									<p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300/90">
										{activity.tag}
									</p>
									<h3 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
										{activity.title}
									</h3>
									<p className="mt-5 text-base leading-relaxed text-white/65 sm:text-lg">
										{activity.description}
									</p>
								</Reveal>

								<Reveal
									direction={imageOnRight ? 'right' : 'left'}
									delay={120}
									className={`relative ${activity.secondaryImage ? 'pb-10 sm:pb-12' : ''}`}
								>
									<div className="relative">
										<div className="overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.03] shadow-[0_24px_80px_rgba(0,0,0,0.45)]">
											<img
												src={activity.image}
												alt={activity.imageAlt}
												loading="lazy"
												decoding="async"
												className="aspect-[4/3] w-full object-cover"
											/>
										</div>

										{activity.secondaryImage && (
											<div
												className={`absolute -bottom-8 hidden w-[46%] overflow-hidden rounded-2xl border border-white/15 bg-black/40 shadow-[0_16px_48px_rgba(0,0,0,0.5)] sm:block ${
													imageOnRight ? '-left-6 lg:-left-10' : '-right-6 lg:-right-10'
												}`}
											>
												<img
													src={activity.secondaryImage}
													alt={activity.secondaryAlt}
													loading="lazy"
													decoding="async"
													className="aspect-[4/3] w-full object-cover"
												/>
											</div>
										)}
									</div>
								</Reveal>
							</article>
						);
					})}
				</div>
			</div>
		</section>
	);
}
