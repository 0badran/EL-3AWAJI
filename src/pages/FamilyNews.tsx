import Footer from "@/components/shared/Footer";
import HeroWrapper from "@/components/shared/HeroWrapper";
import Image from "@/components/shared/Image";
import Navbar from "@/components/shared/Navbar";
import SearchInput from "@/components/shared/SearchInput";
import ServiceGroup from "@/components/shared/ServiceGroup";
import { Separator } from "@/components/ui/separator";

export default function FamilyNews() {
	return (
		<main className="space-y-20">
			<Navbar />
			<HeroWrapper className="relative bg-gradient">
				<Image src="size-full" />
				<div className="absolute flex flex-col md:flex-row justify-between gap-3 md:items-end bottom-10 inset-x-0 w-full container">
					<div className="text-white">
						<h3 className="text-2xl sm:text-3xl md:text-6xl mb-3 md:mb-5">
							أخبار <br />
							العائلة !
						</h3>
						<p className="font-medium text-sm sm:text-base md:text-lg">
							من خلال هذه الصفحة يمكنكم متابعة آخر المستجدات والمناسبات والأحداث
							الخاصة بأفراد العائلة.
						</p>
					</div>
					<SearchInput />
				</div>
			</HeroWrapper>

			<div className="container">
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

			<Footer />
		</main>
	);
}
