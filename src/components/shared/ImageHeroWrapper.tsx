import { cn } from "@/lib/utils";
import { Activity, useState, type ImgHTMLAttributes } from "react";

export default function ImageHeroWrapper({
	children,
	className,
	...props
}: {
	children: React.ReactNode;
	className?: string;
} & ImgHTMLAttributes<HTMLImageElement>) {
	const [isError, setIsError] = useState(false);

	return (
		<section
			className={cn(
				"h-[calc(100vh-80px)] text-white md:h-[calc(100vh-120px)]",
				isError && "bg-gradient",
				className
			)}
		>
			<Activity mode={isError ? "hidden" : "visible"}>
				<img
					loading="lazy"
					className="object-cover size-full"
					onError={() => setIsError(true)}
					{...props}
				/>
			</Activity>
			{children}
		</section>
	);
}
