import { AppBreadcrumb } from "@/components/shared/AppBreadcrumbs";
import FeaturedPersonalitiesCard from "@/components/shared/cards/FeaturedPersonalitiesCard";
import Footer from "@/components/shared/Footer";
import Navbar from "@/components/shared/Navbar";
import SearchInput from "@/components/shared/SearchInput";
import SectionHeader from "@/components/shared/SectionHeader";

export default function FeaturedPersonalities() {
	return (
		<main className="space-y-20">
			<Navbar shadow={false} />
			<section className="container mt-5">
				<AppBreadcrumb
					items={[
						{ label: "وثائق ومعلومات", href: "/documents" },
						{ label: "شخصيات بارزة", href: "/documents/family-documents" },
					]}
				/>
				<div className="flex md:flex-row gap-4 flex-col justify-between items-center mt-5">
					<SectionHeader
						title="وثائق العائلة"
						desc="مجموعة من الوثائق الرسمية والتاريخية التي توثّق إنجازات ومناسبات العائلة .."
					/>

					<SearchInput />
				</div>
				<div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 mt-10">
					{
						/* Cards */
						Array.from({ length: 4 }).map((_, i) => (
							<FeaturedPersonalitiesCard key={i} />
						))
					}
				</div>
			</section>

			<Footer />
		</main>
	);
}
