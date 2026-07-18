const footerLinks = [
	{ label: 'Tentang', href: '#about' },
	{ label: 'Activities', href: '#activities' },
	{ label: 'FAQ', href: '#faq' },
];

export default function Footer() {
	return (
		<footer className="relative z-10 border-t border-white/10 px-6 py-10 md:px-10">
			<div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
				<div className="text-center sm:text-left">
					<p className="text-lg font-bold text-white">
						ADA <span className="font-normal">Community</span>
					</p>
					<p className="mt-1 text-sm text-white/50">
						Komunitas independen calon partisipan Apple Developer Academy.
					</p>
				</div>

				<ul className="flex flex-wrap items-center justify-center gap-6">
					{footerLinks.map((link) => (
						<li key={link.href}>
							<a
								href={link.href}
								className="text-sm text-white/60 transition-colors hover:text-white"
							>
								{link.label}
							</a>
						</li>
					))}
				</ul>
			</div>

			<p className="mx-auto mt-8 max-w-6xl text-center text-xs text-white/35 sm:text-left">
				© {new Date().getFullYear()} ADA Community. Not affiliated with Apple Inc.
			</p>
		</footer>
	);
}
