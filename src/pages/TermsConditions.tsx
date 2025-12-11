import { AppBreadcrumb } from "@/components/shared/AppBreadcrumbs";
import FeaturedPersonalitiesCard from "@/components/shared/cards/FeaturedPersonalitiesCard";
import Footer from "@/components/shared/Footer";
import Navbar from "@/components/shared/Navbar";
import SectionHeader from "@/components/shared/SectionHeader";

export default function TermsConditions() {
	return (
		<main className="space-y-20">
			<Navbar shadow={false} />
			<section className="container mt-5">
				<AppBreadcrumb
					items={[
						{ label: "الشـــروط و الأحكــــام", href: "/terms-conditions" },
					]}
				/>
				<div className="mt-5">
					<SectionHeader
						title="الشـــروط و الأحكــــام !"
						desc="تهدف هذه المنصة إلى توفير مساحة منظمة وموثوقة تجمع أفراد الأسرة وتتيح لهم الاستفادة من الخدمات والمعلومات .."
						align="center"
					/>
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
