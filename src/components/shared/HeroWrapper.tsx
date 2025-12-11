import { cn } from "@/lib/utils";

export default function HeroWrapper({
	children,
	className,
}: {
	children: React.ReactNode;
	className?: string;
}) {
	return (
		<section
			className={cn("h-[calc(100vh-80px)] md:h-[calc(100vh-120px)]", className)}
		>
			{children}
		</section>
	);
}
