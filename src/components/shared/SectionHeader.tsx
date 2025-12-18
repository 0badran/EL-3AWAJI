import { cn } from "@/lib/utils";

export default function SectionHeader({
	title,
	desc,
	align = "start",
	className,
	split,
}: {
	split?: boolean;
	className?: string;
	title: string;
	desc: string;
	align?: "start" | "end" | "right" | "left" | "center";
}) {
	const [first, ...words] = title.split(" ");
	return (
		<div
			className={cn(`text-${align}`, className)}
			// Animate section header on scroll
			data-aos="fade-down"
			data-aos-duration="1000"
		>
			<h3 className="font-extrabold text-xl md:text-2xl lg:text-4xl 2xl:text-6xl mb-3 md:mb-5">
				{split ? (
					<>
						{first} <br /> {words.join(" ")}
					</>
				) : (
					title
				)}
			</h3>
			<p className="font-medium text-sm sm:text-base md:text-lg">{desc}</p>
		</div>
	);
}
