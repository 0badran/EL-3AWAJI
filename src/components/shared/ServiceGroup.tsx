import { cn } from "@/lib/utils";
import type { DataItem } from "@/types";
import ShowMoreButton from "../home/ShowMoreButton";
import { Separator } from "../ui/separator";
import OccasionCard from "./cards/OccasionCard";
import OccasionCardSkeleton from "./skeletons/OccasionCardSkeleton";

interface GroupProps {
	label: string;
	title: string;
	items?: DataItem[];
	showMoreLink?: string;
	container?: boolean;
	align?: "start" | "end" | "right" | "left" | "center";
	separator?: boolean;
	isLoading?: boolean;
}

export default function ServiceGroup({
	label,
	title,
	showMoreLink,
	container = false,
	align = "start",
	separator,
	items,
	isLoading,
}: GroupProps) {
	if (!items || items.length === 0) {
		return null;
	}

	return (
		<>
			<section className={cn("w-full", container && "container")}>
				{/* Title */}
				<div
					className={cn(
						"mb-10",
						showMoreLink && "flex justify-between items-center"
					)}
				>
					<div
						className={`text-${align}`}
						data-aos="fade-down" // animate title from top
						data-aos-duration="1000"
					>
						<h3 className="font-medium text-lg mb-5">{label}</h3>
						<h2 className="font-extrabold text-xl sm:text-2xl md:text-4xl">
							{title}
						</h2>
					</div>
					{showMoreLink ? (
						<div
							data-aos="fade-up"
							data-aos-duration="1000"
							data-aos-delay={200}
						>
							<ShowMoreButton href={showMoreLink} color="gray" />
						</div>
					) : null}
				</div>
				{/* Cards grid */}
				<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
					{isLoading
						? Array.from({ length: 8 }).map((_, i) => (
								<OccasionCardSkeleton key={i} />
						  ))
						: items.map((item, i) => (
								<OccasionCard
									key={item.id}
									data-aos="fade-up"
									data-aos-delay={i * 100} // staggered delay for smooth entrance
									data-aos-duration="800"
									item={item}
								/>
						  ))}
				</div>
			</section>
			{separator && <Separator />}
		</>
	);
}
