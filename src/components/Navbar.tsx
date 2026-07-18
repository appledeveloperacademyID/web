const navLinks = [
	{ label: 'Activities', href: '#activities' },
	{ label: 'FAQ', href: '#faq' },
];

export default function Navbar() {
	return (
		<header className="relative z-10 w-full px-6 py-6 md:px-10 md:py-8">
			<nav className="mx-auto flex max-w-7xl items-center justify-between">
				<a href="/" className="flex items-baseline gap-0.5 text-white">
					<span className="text-xl font-bold tracking-tight md:text-2xl">ADA</span>
					<span className="text-xl font-normal tracking-tight md:text-2xl">Community</span>
				</a>

				<div className="flex items-center gap-6 md:gap-8">
					<ul className="hidden items-center gap-8 sm:flex">
						{navLinks.map((link) => (
							<li key={link.href}>
								<a
									href={link.href}
									className="text-sm font-medium text-white/75 transition-colors hover:text-white"
								>
									{link.label}
								</a>
							</li>
						))}
					</ul>

					<a
						href="https://discord.com"
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#4f8cff] to-[#5b9dff] px-4 py-2.5 text-xs font-semibold text-white shadow-[0_0_24px_rgba(79,140,255,0.35)] transition-transform hover:scale-[1.02] md:px-5 md:text-sm"
					>
						Join Our Discord Server
						<span aria-hidden="true" className="text-sm leading-none">
							↗
						</span>
					</a>
				</div>
			</nav>
		</header>
	);
}
