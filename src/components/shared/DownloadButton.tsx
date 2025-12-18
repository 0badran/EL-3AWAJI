import fetchHelper from "@/helpers/fetch-helper";
import { cn, toastError } from "@/lib/utils";
import { Download } from "lucide-react";
import { useState, type ElementType } from "react";
import { Button } from "../ui/button";

export default function DownloadButton({
	label = "تحميل",
	Icon = Download,
	className,
	route,
}: {
	label?: string;
	Icon?: ElementType;
	className?: string;
	route: string;
}) {
	const [isLoading, setIsLoading] = useState(false);

	if (!route) return null;

	const mutate = async () => {
		setIsLoading(true);
		try {
			await fetchHelper({ route, isFile: true, method: "get" });
		} catch {
			toastError("حدث خطا اثناء تحمل الملف");
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<Button
			className={cn("bg-gradient rounded-full cursor-pointer", className)}
			onClick={mutate}
			disabled={isLoading}
		>
			{label}
			<Icon />
		</Button>
	);
}
