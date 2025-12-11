import { cn } from "@/lib/utils";
import { ArrowLeft } from "lucide-react";
import type { ElementType } from "react";
import { Link } from "react-router";
import { Button } from "../../ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "../../ui/card";
import SectionHeader from "../SectionHeader";

export default function DocumentCard({
	Icon,
	color = "background",
	buttonLabel,
	title,
	desc,
	href,
}: {
	color?: "wallpaper" | "background";
	Icon?: ElementType;
	title: string;
	desc: string;
	buttonLabel: string;
	href: string;
}) {
	return (
		<Card className={`bg-${color}`}>
			<CardHeader>
				<div
					className={cn(
						"h-69 rounded-4xl w-full flex items-center justify-center",
						color === "wallpaper" ? "bg-background" : "bg-wallpaper"
					)}
				>
					{Icon && <Icon />}
				</div>
			</CardHeader>
			<CardContent>
				<SectionHeader title={title} desc={desc} />
			</CardContent>

			<CardFooter className="mt-auto">
				<Link to={href} className="w-full">
					<Button className="bg-gradient w-full cursor-pointer">
						{buttonLabel}
						<ArrowLeft className="size-6 stroke-1" />
					</Button>
				</Link>
			</CardFooter>
		</Card>
	);
}
