import AboutSection from './AboutSection';
import ActivitiesSection from './ActivitiesSection';
import CTASection from './CTASection';
import FAQSection from './FAQSection';
import Footer from './Footer';
import GrainyBackground from './GrainyBackground';
import Hero from './Hero';
import Navbar from './Navbar';
import WhyJoinSection from './WhyJoinSection';

export default function HomePage() {
	return (
		<div className="relative min-h-screen overflow-x-hidden">
			<GrainyBackground />
			<Navbar />
			<main>
				<Hero />
				<AboutSection />
				<ActivitiesSection />
				<WhyJoinSection />
				<FAQSection />
				<CTASection />
			</main>
			<Footer />
		</div>
	);
}
