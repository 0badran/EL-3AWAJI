import type { DataItem } from "@/types";
import Image from "../Image";
import type { HTMLAttributes } from "react";

export default function OccasionCard({
	item,
	...props
}: HTMLAttributes<HTMLDivElement> & { item: DataItem }) {
	return (
		<div {...props}>
			<Image
				src={item.image || item.images?.[0]}
				alt={item.title}
				className="w-full aspect-square mb-4 rounded-lg"
			/>

			{/* Info Row */}
			<div className="flex items-center gap-3 text-[#999999] font-extrabold text-xs mb-3">
				<span className="flex items-center gap-1">
					<span>◔</span>
					{item.date}
				</span>

				<span className="flex items-center gap-1">
					<span>⏱</span>
					{item.since}
				</span>
			</div>

			{/* Title */}
			<h3 className="font-bold text-lg mb-2">{item.title}</h3>

			{/* Description */}
			<div
				className="text-sm font-medium line-clamp-1"
				dangerouslySetInnerHTML={{ __html: item.words }}
			/>
		</div>
	);
}
