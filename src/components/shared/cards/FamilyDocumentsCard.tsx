import {
	Card,
	CardContent,
	CardFooter,
	CardHeader,
} from "@/components/ui/card";
import type { DocumentItem } from "@/types";
import DownloadButton from "../DownloadButton";
import Image from "../Image";

export default function FamilyDocumentsCard({ item }: { item: DocumentItem }) {
	return (
		<Card className="bg-wallpaper rounded-4xl">
			<CardHeader>
				<div className="flex justify-between items-center text-gray">
					<Image src={item.image} className="size-15 rounded-2xl" />
					<p className="text-xs font-medium">{item.date}</p>
				</div>
			</CardHeader>
			<CardContent>
				<h2 className="font-bold text-2xl mb-6 line-clamp-1">{item.name}</h2>
				<p className="text-gray leading-8 line-clamp-2">{item.description}</p>
			</CardContent>

			<CardFooter className="mt-auto">
				<DownloadButton route={`/documents/${item.id}/download`} />
			</CardFooter>
		</Card>
	);
}
