import GrainyBackground from './GrainyBackground';
import Hero from './Hero';
import Navbar from './Navbar';

export default function HomePage() {
	return (
		<div className="relative flex min-h-screen flex-col overflow-hidden">
			<GrainyBackground />
			<Navbar />
			<Hero />
		</div>
	);
}
