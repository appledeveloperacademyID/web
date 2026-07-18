import { useState } from 'react';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

const faqs = [
	{
		question: 'Siapa saja yang bisa join ADA Community?',
		answer:
			'Siapa pun yang sedang atau akan mendaftar Apple Developer Academy — mahasiswa, fresh graduate, atau self-learner. Tidak perlu background coding kuat, asal mau belajar dan aktif.',
	},
	{
		question: 'Apakah komunitas ini berbayar?',
		answer:
			'Tidak. Semua kegiatan inti di Discord gratis. Kami percaya akses ke persiapan seleksi ADA harus terbuka untuk semua.',
	},
	{
		question: 'Bagaimana cara ikut sesi online test atau mock interview?',
		answer:
			'Join Discord server kami, baca channel #announcements untuk jadwal mingguan, lalu daftar di channel sesi yang relevan. Sesi diumumkan beberapa hari sebelumnya.',
	},
	{
		question: 'Saya pemula banget di coding, aman nggak?',
		answer:
			'Aman. Banyak member mulai dari nol. Sesi coding together dirancang untuk pair programming — kamu belajar sambil praktik bareng, bukan sendirian.',
	},
	{
		question: 'Apakah ini komunitas resmi dari Apple?',
		answer:
			'Tidak. ADA Community adalah komunitas independen oleh dan untuk calon partisipan Apple Developer Academy. Kami tidak berafiliasi resmi dengan Apple Inc.',
	},
];

export default function FAQSection() {
	const [openIndex, setOpenIndex] = useState<number | null>(0);

	return (
		<section id="faq" className="relative z-10 px-6 py-24 md:px-10 md:py-32">
			<div className="mx-auto max-w-3xl">
				<Reveal>
					<SectionHeading
						eyebrow="FAQ"
						title="Pertanyaan yang sering ditanyakan"
						description="Masih ragu? Ini jawaban singkat sebelum kamu join server Discord kami."
					/>
				</Reveal>

				<div className="mt-14 space-y-3">
					{faqs.map((faq, index) => {
						const isOpen = openIndex === index;

						return (
							<Reveal key={faq.question} delay={index * 70}>
								<div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm">
									<button
										type="button"
										onClick={() => setOpenIndex(isOpen ? null : index)}
										className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
										aria-expanded={isOpen}
									>
										<span className="font-medium text-white">{faq.question}</span>
										<span
											className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 text-sm text-white/70 transition-transform ${isOpen ? 'rotate-45' : ''}`}
											aria-hidden="true"
										>
											+
										</span>
									</button>
									{isOpen && (
										<div className="border-t border-white/5 px-6 pb-5 pt-4">
											<p className="text-sm leading-relaxed text-white/65 sm:text-base">
												{faq.answer}
											</p>
										</div>
									)}
								</div>
							</Reveal>
						);
					})}
				</div>
			</div>
		</section>
	);
}
