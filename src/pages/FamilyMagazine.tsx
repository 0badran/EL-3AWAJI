import Footer from "@/components/shared/Footer";
import HeroWrapper from "@/components/shared/HeroWrapper";
import Image from "@/components/shared/Image";
import Navbar from "@/components/shared/Navbar";
import SearchInput from "@/components/shared/SearchInput";
import ServiceGroup from "@/components/shared/ServiceGroup";

export default function FamilyMagazine() {
	return (
		<main className="space-y-20">
			<Navbar />
			<HeroWrapper className="relative bg-gradient">
				<Image src="size-full" />
				<div className="absolute flex flex-col md:flex-row justify-between gap-3 md:items-end bottom-10 inset-x-0 w-full container">
					<div className="text-white">
						<h3 className="text-2xl sm:text-3xl md:text-6xl mb-3 md:mb-5">
							مجلة <br />
							العائلة !
						</h3>
						<p className="font-medium text-sm sm:text-base md:text-lg">
							مجلة العائلة هي نافذة إعلامية مخصّصة لعرض المحتوى الخاص
							بالعائلة...
						</p>
					</div>
					<SearchInput />
				</div>
			</HeroWrapper>

			<ServiceGroup
				title="من لقاءات المحبة إلى الملتقيات السنوية."
				label="الفعاليات والمناسبات 🎊"
				align="center"
				container
			/>

			<Footer />
		</main>
	);
}
