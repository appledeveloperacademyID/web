interface DiscordButtonProps {
	className?: string;
	size?: 'sm' | 'md' | 'lg';
	label?: string;
}

export default function DiscordButton({
	className = '',
	size = 'md',
	label = 'Join Our Discord Server',
}: DiscordButtonProps) {
	const sizeClasses = {
		sm: 'px-4 py-2 text-xs',
		md: 'px-5 py-2.5 text-sm',
		lg: 'px-6 py-3 text-base',
	};

	return (
		<a
			href="https://discord.com"
			target="_blank"
			rel="noopener noreferrer"
			className={`inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#4f8cff] to-[#5b9dff] font-semibold text-white shadow-[0_0_24px_rgba(79,140,255,0.35)] transition-transform hover:scale-[1.02] ${sizeClasses[size]} ${className}`}
		>
			{label}
			<span aria-hidden="true" className="text-sm leading-none">
				↗
			</span>
		</a>
	);
}
