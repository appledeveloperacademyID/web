interface SectionHeadingProps {
	eyebrow: string;
	title: string;
	description?: string;
	align?: 'left' | 'center';
}

export default function SectionHeading({
	eyebrow,
	title,
	description,
	align = 'center',
}: SectionHeadingProps) {
	const alignment =
		align === 'center'
			? 'mx-auto max-w-3xl text-center'
			: 'max-w-2xl text-left';

	return (
		<div className={alignment}>
			<p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300/90">
				{eyebrow}
			</p>
			<h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
				{title}
			</h2>
			{description && (
				<p className="mt-4 text-base leading-relaxed text-white/65 sm:text-lg">
					{description}
				</p>
			)}
		</div>
	);
}
