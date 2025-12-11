import { cn } from "@/lib/utils";
import DocumentCard from "../shared/cards/DocumentCard";
import SectionHeader from "../shared/SectionHeader";
import ShowMoreButton from "./ShowMoreButton";
import { familyDocuments } from "@/assets/data";

export default function DocumentsSection({ page }: { page?: boolean }) {
	return (
		<section className={cn("w-full", !page && "bg-gray-100 py-14")}>
			<div className="container">
				<div
					className={cn("mb-10", !page && "flex justify-between items-center")}
				>
					<SectionHeader
						title="وثائق الأسرة وتاريخها — ذاكرة الأجيال !"
						desc="نوثّق حاضرنا ونحفظ ماضينا بفخرٍ واعتزاز،"
						align={page ? "center" : "left"}
					/>
					{!page && <ShowMoreButton href="/documents" color="white" />}
				</div>
				<div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
					{familyDocuments.map((item, i) => (
						<DocumentCard
							key={i}
							{...item}
							color={page ? "wallpaper" : "background"}
						/>
					))}
				</div>
			</div>
		</section>
	);
}
