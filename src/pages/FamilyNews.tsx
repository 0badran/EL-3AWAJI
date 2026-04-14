import EmptyCard from "@/components/shared/cards/EmptyCard";
import Footer from "@/components/shared/Footer";
import ImageHeroWrapper from "@/components/shared/ImageHeroWrapper";
import Navbar from "@/components/shared/Navbar";
import { Pagination } from "@/components/shared/Pagination";
import SearchInput from "@/components/shared/SearchInput";
import SectionHeader from "@/components/shared/SectionHeader";
import ServiceGroup from "@/components/shared/ServiceGroup";
import useAppFetch from "@/hooks/use-app-fetch";
import type { DataItem, NewsData } from "@/types";
import { useSearchParams } from "react-router";
import Loading from "./Loading";

export default function FamilyNews() {
	const [searchParams] = useSearchParams();
	const q = searchParams.get("q") ?? "";
	const page = searchParams.get("page") ?? "1";

	const newsApi = useAppFetch<NewsData>({
		route: `/familyNews?search=${q}&page=${page}`,
	});

	const wedding: DataItem[] = [];
	const congratulation: DataItem[] = [];
	const obituary: DataItem[] = [];
	const event: DataItem[] = [];

	const gallery = newsApi.data?.data?.gallery?.[0];
	const data = newsApi.data?.data?.latest_family_news?.data;
	const pagination = newsApi.data?.data?.latest_family_news?.pagination;

	// Distribute data on arrays
	data?.forEach((item) => {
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
			{!gallery ? (
				<Loading />
			) : (
				//Hero Section
				<ImageHeroWrapper src={gallery?.image} className="relative">
					<div
						className="absolute flex flex-col md:flex-row justify-between gap-3 md:items-end bottom-10 inset-x-0 w-full container"
						data-aos="fade-up"
						data-aos-delay={200}
					>
						<SectionHeader
							split
							title={gallery?.title ?? "أخبار العائلة !"}
							desc={
								gallery?.description ??
								"من خلال هذه الصفحة يمكنكم متابعة آخر المستجدات والمناسبات والأحداث الخاصة بأفراد العائلة."
							}
						/>
						<SearchInput />
					</div>
				</ImageHeroWrapper>
			)}
			{data?.length === 0 ? (
				<EmptyCard
					title="لا يوجد اخبار العائلة حاليآ !"
					desc="سيتم إضافتها في أقرب وقت"
				/>
			) : (
				<div className="container space-y-20">
					<ServiceGroup
						items={wedding}
						label="الزواج 💍"
						title="أفراح العائلة — زواجات تجمعنا بالمحبة والفرح !"
						isLoading={newsApi.isLoading}
						separator
					/>

					<ServiceGroup
						items={congratulation}
						label="تهنئة 🎉"
						title="تهانينا — لحظات الفرح التي تجمعنا !"
						isLoading={newsApi.isLoading}
						separator
					/>

					<ServiceGroup
						items={obituary}
						label="نعي 🕊️"
						title="بقلوبٍ مؤمنة — ننعى أحبتنا وندعو لهم بالرحمة"
						isLoading={newsApi.isLoading}
					/>

					<Pagination totalPages={pagination?.last_page ?? 1} />
				</div>
			)}

			<Footer />
		</main>
	);
}
