import { Download } from "lucide-react";
import { Button } from "../ui/button";
import type { ElementType } from "react";
import { cn } from "@/lib/utils";

export default function DownloadButton({
	label = "تحميل",
	Icon = Download,
	className,
}: {
	label?: string;
	Icon?: ElementType;
	className?: string;
}) {
	return (
		<Button
			className={cn("bg-gradient rounded-full cursor-pointer", className)}
			onClick={() => console.log("تحميل الملف...")}
		>
			{label}
			<Icon />
		</Button>
	);
}
