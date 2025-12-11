import type { ImgHTMLAttributes } from "react";
// import placeholder from "@/assets/placeholder.webp";

type Props = {
	fallback?: string;
} & ImgHTMLAttributes<HTMLImageElement>;

export default function Image({ fallback, ...props }: Props) {
	return (
		<img
			{...props}
			onError={(e) => {
				e.currentTarget.onerror = null;
				e.currentTarget.src = fallback || "#";
			}}
		/>
	);
}
