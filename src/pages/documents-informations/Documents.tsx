import DocumentsSection from "@/components/home/DocumentsSection";
import Footer from "@/components/shared/Footer";
import HeroWrapper from "@/components/shared/HeroWrapper";
import Image from "@/components/shared/Image";
import Navbar from "@/components/shared/Navbar";
import SearchInput from "@/components/shared/SearchInput";

export default function Documents() {
	return (
		<main className="space-y-20">
			<Navbar />
			<HeroWrapper className="relative bg-gradient">
				<Image src="size-full" />
				<div className="absolute flex flex-col md:flex-row justify-between gap-3 md:items-end bottom-10 inset-x-0 w-full container">
					<div className="text-white">
						<h3 className="text-2xl sm:text-3xl md:text-6xl mb-3 md:mb-5">
							وثائق <br />
							ومعلومات !
						</h3>
						<p className="font-medium text-sm sm:text-base md:text-lg">
							تتيح صفحة الوثائق والمعلومات الوصول إلى المواد الرسمية والسجلات
							المرجعية الخاصة بالعائلة...
						</p>
					</div>
					<SearchInput />
				</div>
			</HeroWrapper>

			<DocumentsSection page />

			<Footer />
		</main>
	);
}
