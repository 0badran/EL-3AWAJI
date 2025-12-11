export default function SectionHeader({
	title,
	desc,
	align = "start",
}: {
	title: string;
	desc: string;
	align?: "start" | "end" | "right" | "left" | "center";
}) {
	return (
		<div className={`text-${align}`}>
			<h3 className="font-extrabold text-xl sm:text-2xl md:text-4xl mb-3 md:mb-5">
				{title}
			</h3>
			<p className="font-medium text-gray text-sm sm:text-base md:text-lg">{desc}</p>
		</div>
	);
}
