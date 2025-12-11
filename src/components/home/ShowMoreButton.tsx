import { cn } from "@/lib/utils";
import { ChartNoAxesColumn } from "lucide-react";
import { Link } from "react-router";

export default function ShowMoreButton({
	href,
	color = "none",
}: {
	color?: "gray" | "white" | "none";
	href: string;
}) {
	return (
		<Link to={href}>
			<button
				className={cn(
					"cursor-pointer rounded-full group flex items-center gap-4 py-1 px-3 md:py-2.5 md:px-5",
					(() => {
						switch (color) {
							case "gray":
								return "bg-gray/10";
							case "white":
								return "bg-white";
							default:
								return "";
						}
					})()
				)}
			>
				<span className="text-gray font-extrabold text-xs sm:text-base">
					شــاهد المزيــــــد
				</span>
				<div className="bg-gray rounded-full p-2 md:p-5 flex items-center justify-center">
					<ChartNoAxesColumn className="rotate-90 size-5 text-white transition-transform group-hover:scale-120" />
				</div>
			</button>
		</Link>
	);
}
