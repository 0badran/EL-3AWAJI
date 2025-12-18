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
					"cursor-pointer rounded-full group flex items-center gap-4 p-1.5 pr-2.5 md:p-2.5 md:pr-3.75",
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
				// Animate the button on scroll
				data-aos="fade-up"
				data-aos-duration="800"
			>
				<span className="text-gray font-extrabold text-nowrap text-xs sm:text-base">
					شــاهد المزيــــــد
				</span>
				<div className="bg-gray rounded-full p-2.5 flex items-center justify-center">
					<ChartNoAxesColumn className="rotate-90 size-5 text-white transition-transform group-hover:scale-120" />
				</div>
			</button>
		</Link>
	);
}
