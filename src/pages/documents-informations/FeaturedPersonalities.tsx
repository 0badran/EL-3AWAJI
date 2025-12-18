import { AppBreadcrumb } from "@/components/shared/AppBreadcrumbs";
import EmptyCard from "@/components/shared/cards/EmptyCard";
import FeaturedPersonalitiesCard from "@/components/shared/cards/FeaturedPersonalitiesCard";
import Footer from "@/components/shared/Footer";
import Navbar from "@/components/shared/Navbar";
import { Pagination } from "@/components/shared/Pagination";
import SearchInput from "@/components/shared/SearchInput";
import SectionHeader from "@/components/shared/SectionHeader";
import FeaturedPersonalitiesCardSkeleton from "@/components/shared/skeletons/FeaturedPersonalitiesCardSkeleton";
import useAppFetch from "@/hooks/use-app-fetch";
import type { FeaturedPersonaltiesCard } from "@/types";
import { useSearchParams } from "react-router";

export default function FeaturedPersonalities() {
	const [searchParams] = useSearchParams();
	const q = searchParams.get("q") ?? "";
	const page = searchParams.get("page") ?? "1";

	const { data, isLoading } = useAppFetch<FeaturedPersonaltiesCard[]>({
		route: `/featuredPersonalties?search=${q}&page=${page}`,
	});

	const items = data?.data;
	const pagination = data?.pagination;

	return (
		<main className="space-y-20">
			<Navbar shadow={false} />
			<section
				className="container mt-5"
				data-aos="fade-up"
				data-aos-duration="1000"
				data-aos-delay={200}
			>
				<AppBreadcrumb
					items={[
						{ label: "وثائق ومعلومات", href: "/documents" },
						{
							label: "شخصيات بارزة",
							href: "/documents/featured-personalities",
						},
					]}
				/>

				<div
					className="flex md:flex-row gap-4 flex-col justify-between items-center mt-5 mb-10"
					data-aos="fade-up"
					data-aos-duration="1000"
					data-aos-delay={300}
				>
					<SectionHeader
						title="وثائق العائلة"
						desc="مجموعة من الوثائق الرسمية والتاريخية التي توثّق إنجازات ومناسبات العائلة .."
					/>

					<SearchInput
						data-aos="fade-left"
						data-aos-duration="1000"
						data-aos-delay={400}
					/>
				</div>

				{items?.length === 0 ? (
					<EmptyCard
						title="لا يوجد شخصيات بارزة حاليآ !"
						desc="سيتم إضافتها في أقرب وقت"
					/>
				) : (
					<div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 mt-10">
						{isLoading
							? Array.from({ length: 12 }).map((_, i) => (
									<div
										key={i}
										data-aos="fade-up"
										data-aos-delay={i * 90}
									>
										<FeaturedPersonalitiesCardSkeleton />
									</div>
							  ))
							: items?.map((item, i) => (
									<div
										key={i}
										data-aos="fade-up"
										data-aos-delay={i * 90}
									>
										<FeaturedPersonalitiesCard item={item} />
									</div>
							  ))}
					</div>
				)}
			</section>

			<Pagination totalPages={pagination?.last_page ?? 1} />

			<Footer />
		</main>
	);
}
