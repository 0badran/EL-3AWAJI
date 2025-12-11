import Navbar from "@/components/shared/Navbar";
import "./App.css";
import DocumentsSection from "./components/home/DocumentsSection";
import FamilyNewsSection from "./components/home/FamilyNewsSection";
import FamilyServicesSection from "./components/home/FamilyServicesSection";
import FamilyTreeSection from "./components/home/FamilyTreeSection";
import Hero from "./components/home/Hero";
import Footer from "./components/shared/Footer";
import ServiceGroup from "./components/shared/ServiceGroup";
import { Separator } from "./components/ui/separator";

function App() {
	return (
		<main className="space-y-20">
			<Navbar />

			<Hero />

			<div className="container">
				<FamilyNewsSection />

				<Separator />

				<ServiceGroup
					label="الزواج 💍"
					title="أفراح العائلة — زواجات تجمعنا بالمحبة والفرح !"
				/>

				<Separator />

				<ServiceGroup
					label="تهنئة 🎉"
					title="تهانينا — لحظات الفرح التي تجمعنا !"
				/>

				<Separator />

				<ServiceGroup
					label="نعي 🕊️"
					title="بقلوبٍ مؤمنة — ننعى أحبتنا وندعو لهم بالرحمة"
				/>
			</div>

			<FamilyServicesSection />

			<FamilyTreeSection />

			<DocumentsSection />

			<ServiceGroup
				showMoreLink="#"
				container
				label="الفعاليات والمناسبات 🎊"
				title="من لقاءات المحبة إلى الملتقيات السنوية."
			/>

			<Footer />
		</main>
	);
}

export default App;
