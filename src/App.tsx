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
import useAppFetch from "./hooks/use-app-fetch";
import type { HomeData, DataItem } from "./types";
import Loading from "./pages/Loading";

function App() {
	const homeApi = useAppFetch<HomeData>({
		route: "/home/latestNews",
	});

	if (homeApi.isLoading) {
		return <Loading />;
	}

	const gallery = homeApi.data?.data?.gallery;

	const wedding: DataItem[] = [];
	const congratulation: DataItem[] = [];
	const obituary: DataItem[] = [];
	const event: DataItem[] = [];
	// Distribute data on arrays
	homeApi.data?.data?.latest_family_news?.data.forEach((item) => {
		switch (item.type) {
			case "wedding":
				wedding.push(item);
				break;
			case "obituary":
				obituary.push(item);
				break;
			case "congratulation":
				congratulation.push(item);
				break;
			default:
				event.push(item);
		}
	});

	return (
		<main className="space-y-20">
			<Navbar />

			<Hero gallery={gallery} />

			<div className="container">
				<FamilyNewsSection />

				<Separator />

				<ServiceGroup
					items={wedding}
					label="الزواج 💍"
					title="أفراح العائلة — زواجات تجمعنا بالمحبة والفرح !"
					separator
				/>

				<ServiceGroup
					items={congratulation}
					label="تهنئة 🎉"
					title="تهانينا — لحظات الفرح التي تجمعنا !"
					separator
				/>

				<ServiceGroup
					items={obituary}
					label="نعي 🕊️"
					title="بقلوبٍ مؤمنة — ننعى أحبتنا وندعو لهم بالرحمة"
				/>
			</div>

			<FamilyServicesSection />

			<FamilyTreeSection />

			<DocumentsSection />

			<ServiceGroup
				showMoreLink="/event"
				container
				label="الفعاليات والمناسبات 🎊"
				title="من لقاءات المحبة إلى الملتقيات السنوية."
				items={event}
			/>

			<Footer />
		</main>
	);
}

export default App;
