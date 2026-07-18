import DiscordButton from './ui/DiscordButton';

const navLinks = [
	{ label: 'Tentang', href: '#about' },
	{ label: 'Activities', href: '#activities' },
	{ label: 'FAQ', href: '#faq' },
];

export default function Navbar() {
	return (
		<header className="sticky top-0 z-20 w-full border-b border-white/5 bg-black/20 px-6 py-5 backdrop-blur-md md:px-10">
			<nav className="mx-auto flex max-w-6xl items-center justify-between gap-4">
				<a href="/" className="flex shrink-0 items-baseline gap-0.5 text-white">
					<span className="text-xl font-bold tracking-tight md:text-2xl">ADA</span>
					<span className="text-xl font-normal tracking-tight md:text-2xl">Community</span>
				</a>

				<div className="flex items-center gap-4 md:gap-8">
					<ul className="hidden items-center gap-7 lg:flex">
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

					<DiscordButton size="sm" className="hidden sm:inline-flex" />
					<DiscordButton size="sm" className="sm:hidden" label="Join Discord" />
				</div>
			</nav>
		</header>
	);
}
