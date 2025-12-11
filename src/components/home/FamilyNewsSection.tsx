import SectionHeader from "../shared/SectionHeader";
import ShowMoreButton from "./ShowMoreButton";

export default function FamilyNewsSection() {
	return (
		<section className="flex justify-between items-center">
			<SectionHeader
				title="آخر أخبار العائلة !"
				desc="تابع آخر المناسبات والأخبار الخاصة بأفراد العائلة."
			/>
			<ShowMoreButton href="/family-news" color="gray" />
		</section>
	);
}
