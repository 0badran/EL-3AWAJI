import { cn } from "@/lib/utils";
import ShowMoreButton from "../home/ShowMoreButton";
import OccasionCard from "./cards/OccasionCard";

interface GroupProps {
	label: string;
	title: string;
	items?: unknown[];
	showMoreLink?: string;
	container?: boolean;
	align?: "start" | "end" | "right" | "left" | "center";
}

export default function ServiceGroup({
	label,
	title,
	showMoreLink,
	container = false,
	align = "start",
}: GroupProps) {
	return (
		<section className={cn("w-full", container && "container")}>
			{/* Title */}
			<div
				className={cn(
					"mb-10",
					showMoreLink && "flex justify-between items-center"
				)}
			>
				<div className={`text-${align}`}>
					<h3 className="font-medium text-lg mb-5">{label}</h3>
					<h2 className="font-extrabold text-xl sm:text-2xl md:text-4xl">
						{title}
					</h2>
				</div>

				{showMoreLink ? <ShowMoreButton href={showMoreLink} /> : null}
			</div>

			{/* Cards */}
			<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
				{[1, 2, 3, 4].map((i) => (
					<OccasionCard key={i} />
				))}
			</div>
		</section>
	);
}
