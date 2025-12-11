export default function IconWrapper({
	children,
	color = "background",
}: {
	children: React.ReactNode;
	color?: "wallpaper" | "background";
}) {
	return (
		<div
			className={`size-21 bg-${color} mx-auto rounded-4xl flex items-center justify-center`}
		>
			{children}
		</div>
	);
}
