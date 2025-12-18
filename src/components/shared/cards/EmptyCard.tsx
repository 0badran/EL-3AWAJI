import { cn } from "@/lib/utils";
import { LucideMessageCircleWarning } from "lucide-react";

export default function EmptyCard({
	title,
	desc,
	className,
}: {
	title: string;
	desc: string;
	className?: string;
}) {
	return (
		<div
			className={cn(
				"text-center gap-5 flex flex-col justify-center items-center",
				className
			)}
		>
			<LucideMessageCircleWarning className="fill-gray size-20 text-white" />

			<h3 className="font-extrabold text-xl md:text-2xl lg:text-4xl 2xl:text-6xl">
				{title}
			</h3>
			<p className="font-medium text-gray text-sm sm:text-base md:text-lg">
				{desc}
			</p>
		</div>
	);
}
