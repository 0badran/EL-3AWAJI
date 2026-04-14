import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardFooter,
	CardHeader,
} from "@/components/ui/card";
import { MoveLeftIcon } from "lucide-react";
import Image from "../Image";
import { Link } from "react-router";
import type { FeaturedPersonaltiesCard } from "@/types";

export default function FeaturedPersonalitiesCard({
	item,
}: {
	item: FeaturedPersonaltiesCard;
}) {
	return (
		<Card className="bg-wallpaper rounded-4xl">
			<CardHeader>
				<div className="mx-auto">
					<Image src={item.photo} className="size-37 rounded-4xl" />
				</div>
			</CardHeader>
			<CardContent>
				<h2 className="font-bold text-2xl mb-6 text-center line-clamp-1">
					{item.fullNameTitle}
				</h2>
			</CardContent>

			<CardFooter className="mt-auto">
				<Link
					to={`/documents/featured-personalities/${item.id}`}
					className="mx-auto"
				>
					<Button className="bg-gradient cursor-pointer">
						عرض
						<MoveLeftIcon className="size-6 stroke-1" />
					</Button>
				</Link>
			</CardFooter>
		</Card>
	);
}
