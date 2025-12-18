import { AppBreadcrumb } from "@/components/shared/AppBreadcrumbs";
import EmptyCard from "@/components/shared/cards/EmptyCard";
import FamilyDocumentsCard from "@/components/shared/cards/FamilyDocumentsCard";
import Footer from "@/components/shared/Footer";
import Navbar from "@/components/shared/Navbar";
import { Pagination } from "@/components/shared/Pagination";
import SearchInput from "@/components/shared/SearchInput";
import SectionHeader from "@/components/shared/SectionHeader";
import FamilyDocumentsCardSkeleton from "@/components/shared/skeletons/FamilyDocumentsCardSkeleton";
import useAppFetch from "@/hooks/use-app-fetch";
import type { DocumentItem } from "@/types";
import { useSearchParams } from "react-router";

export default function FamilyDocuments() {
	const [searchParams] = useSearchParams();
	const q = searchParams.get("q") ?? "";
	const page = searchParams.get("page") ?? "1";
	const { data, isLoading } = useAppFetch<{
		documents: DocumentItem[];
	}>({
		route: `/documents?search=${q}&page=${page}`,
	});

	const documents = data?.data?.documents;
	const pagination = data?.pagination;

	return (
		<main className="space-y-20">
			<Navbar shadow={false} />
			<section className="container mt-5">
				<AppBreadcrumb
					items={[
						{ label: "وثائق ومعلومات", href: "/documents" },
						{ label: "وثائق العائلة", href: "/documents/family-documents" },
					]}
				/>
				<div className="flex md:flex-row flex-col gap-4 justify-between items-center mt-5 mb-10">
					<SectionHeader
						title="وثائق العائلة"
						desc="مجموعة من الوثائق الرسمية والتاريخية التي توثّق إنجازات ومناسبات العائلة .."
					/>

					<SearchInput />
				</div>
				{documents?.length === 0 ? (
					<EmptyCard
						title="لا يوجد وثائق الأسرة حاليآ !"
						desc="سيتم إضافتها في أقرب وقت"
					/>
				) : (
					<div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 mt-10">
						{isLoading
							? Array.from({ length: 8 }).map((_, i) => (
									<div
										key={i}
										data-aos="fade-up"
										data-aos-delay={i * 90} // staggered delay for sequential effect
									>
										<FamilyDocumentsCardSkeleton />
									</div>
							  ))
							: documents?.map((item, i) => (
									<div key={item.id} data-aos="fade-up" data-aos-delay={i * 90}>
										<FamilyDocumentsCard item={item} />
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
