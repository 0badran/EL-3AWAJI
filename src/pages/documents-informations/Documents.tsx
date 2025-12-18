import DocumentsSection from "@/components/home/DocumentsSection";
import Footer from "@/components/shared/Footer";
import ImageHeroWrapper from "@/components/shared/ImageHeroWrapper";
import Navbar from "@/components/shared/Navbar";
import SearchInput from "@/components/shared/SearchInput";
import useAppFetch from "@/hooks/use-app-fetch";
import type { Gallery } from "@/types";
import Loading from "../Loading";
import SectionHeader from "@/components/shared/SectionHeader";

export default function Documents() {
	const { data, isLoading } = useAppFetch<{
		gallery: Gallery;
	}>({
		route: "/documents",
	});

	if (isLoading) return <Loading />;

	const gallery = data?.data?.gallery;

	return (
		<main className="space-y-20">
			<Navbar />
			<ImageHeroWrapper src={gallery?.image} className="relative">
				<div
					className="absolute flex flex-col md:flex-row justify-between gap-3 md:items-end bottom-10 inset-x-0 w-full container"
					data-aos="fade-up"
					data-aos-duration="1000"
					data-aos-delay={200}
				>
					{/* Text section */}
					<SectionHeader
						title={gallery?.title ?? "وثائق ومعلومات !"}
						desc={
							gallery?.description ??
							"تتيح صفحة الوثائق والمعلومات الوصول إلى المواد الرسمية والسجلات المرجعية الخاصة بالعائلة..."
						}
						split
					/>
					{/* Search Input */}
					<SearchInput />
				</div>
			</ImageHeroWrapper>

			<DocumentsSection page />

			<Footer />
		</main>
	);
}
