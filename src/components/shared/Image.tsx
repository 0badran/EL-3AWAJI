import type { ImgHTMLAttributes } from "react";
import logo from "@/assets/images/logo.svg";

export default function Image({
	...props
}: ImgHTMLAttributes<HTMLImageElement>) {
	return (
		<div>
			<img
				loading="lazy"
				{...props}
				onError={(e) => {
					const target = e.currentTarget;
					target.onerror = null;
					target.src = logo;
					target.parentElement!.className =
						"bg-gray-200 flex items-center justify-center " + target.className;
					target.alt = "صورة افتراضية";
					target.className = "object-contain";
				}}
				src={props.src || "fakebase"}
			/>
		</div>
	);
}
