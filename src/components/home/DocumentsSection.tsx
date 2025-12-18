import { cn } from "@/lib/utils";
import DocumentCard from "../shared/cards/DocumentCard";
import SectionHeader from "../shared/SectionHeader";
import ShowMoreButton from "./ShowMoreButton";
import { familyDocuments } from "@/assets/data";
import { useSearchParams } from "react-router";
import EmptyCard from "../shared/cards/EmptyCard";

export default function DocumentsSection({ page }: { page?: boolean }) {
	const [searchParams] = useSearchParams();
	const q = searchParams.get("q") ?? "";
	const filterData = familyDocuments.filter((item) => item.title.includes(q));

	return (
		<section className={cn("w-full", !page && "bg-gray-100 py-14")}>
			{filterData.length === 0 ? (
				<EmptyCard
					title="لا يتم العثور علي وثائق !"
					desc="سيتم إضافتها في أقرب وقت"
				/>
			) : (
				<div className="container">
					<div
						className={cn(
							"mb-10",
							!page && "flex justify-between items-center"
						)}
					>
						<SectionHeader
							title="وثائق الأسرة وتاريخها — ذاكرة الأجيال !"
							desc="نوثّق حاضرنا ونحفظ ماضينا بفخرٍ واعتزاز،"
							align={page ? "center" : "left"}
						/>
						{!page && <ShowMoreButton href="/documents" color="white" />}
					</div>

					<div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
						{filterData.map((item, i) => (
							<div
								key={i}
								data-aos="fade-up"
								data-aos-delay={i * 100}
								data-aos-duration="800"
							>
								<DocumentCard
									{...item}
									color={page ? "wallpaper" : "background"}
								/>
							</div>
						))}
					</div>
				</div>
			)}
		</section>
	);
}
