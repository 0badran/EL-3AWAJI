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

export default function FeaturedPersonalitiesCard() {
	return (
		<Card className="bg-wallpaper rounded-4xl">
			<CardHeader>
				<div className="mx-auto">
					<Image src="/image.png" className="size-37 rounded-4xl" />
				</div>
			</CardHeader>
			<CardContent>
				<h2 className="font-bold text-2xl mb-6 text-center">د. أحمد بن خالد</h2>
			</CardContent>

			<CardFooter className="mt-auto">
				<Link to={`/documents/featured-personalities/${1}`} className="mx-auto">
					<Button className="bg-gradient cursor-pointer">
						عرض
						<MoveLeftIcon className="size-6 stroke-1" />
					</Button>
				</Link>
			</CardFooter>
		</Card>
	);
}
