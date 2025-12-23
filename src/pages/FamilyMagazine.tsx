import EmptyCard from "@/components/shared/cards/EmptyCard";
import Footer from "@/components/shared/Footer";
import ImageHeroWrapper from "@/components/shared/ImageHeroWrapper";
import Navbar from "@/components/shared/Navbar";
import { Pagination } from "@/components/shared/Pagination";
import SearchInput from "@/components/shared/SearchInput";
import SectionHeader from "@/components/shared/SectionHeader";
import ServiceGroup from "@/components/shared/ServiceGroup";
import useAppFetch from "@/hooks/use-app-fetch";
import type { DataItem, Gallery } from "@/types";
import { useSearchParams } from "react-router";
import Loading from "./Loading";

export default function FamilyMagazine() {
	const [searchParams] = useSearchParams();
	const q = searchParams.get("q") ?? "";
	const page = searchParams.get("page") ?? "1";
	const { data, isLoading } = useAppFetch<{
		gallery: Gallery;
		events: DataItem[];
	}>({
		route: `/familyMagazine?search=${q}&page=${page}`,
	});

	const pagination = data?.pagination;
	const events = data?.data?.events;
	const gallery = data?.data?.gallery;

	return (
		<main className="space-y-20">
			<Navbar />
			{!gallery ? (
				<Loading />
			) : (
				<ImageHeroWrapper className="relative" src={gallery?.image}>
					<div
						className="absolute flex flex-col md:flex-row justify-between gap-3 md:items-end bottom-10 inset-x-0 w-full container"
						data-aos="fade-up"
						data-aos-delay={200}
					>
						<SectionHeader
							split
							title={gallery?.title ?? "مجلة العائلة !"}
							desc={
								gallery?.description ??
								"مجلة العائلة هي نافذة إعلامية مخصّصة لعرض المحتوى الخاص بالعائلة..."
							}
						/>
						<SearchInput />
					</div>
				</ImageHeroWrapper>
			)}
			{events?.length === 0 ? (
				<EmptyCard
					title="لا يوجد فعاليات ومناسبات حاليآ !"
					desc="سيتم إضافتها في أقرب وقت"
				/>
			) : (
				<ServiceGroup
					title="من لقاءات المحبة إلى الملتقيات السنوية."
					label="الفعاليات والمناسبات 🎊"
					align="center"
					items={events}
					container
					isLoading={isLoading}
				/>
			)}

			<Pagination totalPages={pagination?.last_page ?? 1} />

			<Footer />
		</main>
	);
}
