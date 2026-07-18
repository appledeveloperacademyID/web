import type { ReactNode } from 'react';

interface GlassCardProps {
	children: ReactNode;
	className?: string;
}

export default function GlassCard({ children, className = '' }: GlassCardProps) {
	return (
		<div
			className={`rounded-2xl border border-white/10 bg-white/[0.04] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-sm transition-colors hover:border-white/20 hover:bg-white/[0.06] md:p-8 ${className}`}
		>
			{children}
		</div>
	);
}
