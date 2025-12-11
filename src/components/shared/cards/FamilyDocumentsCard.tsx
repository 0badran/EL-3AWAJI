import {
	Card,
	CardContent,
	CardFooter,
	CardHeader,
} from "@/components/ui/card";
import { PersonStandingIcon } from "lucide-react";
import DownloadButton from "../DownloadButton";
import IconWrapper from "../IconWrapper";

export default function FamilyDocumentsCard() {
	return (
		<Card className="bg-wallpaper rounded-4xl">
			<CardHeader>
				<div className="flex justify-between items-center text-gray">
					<IconWrapper>
						<PersonStandingIcon className="size-10 stroke-1" />
					</IconWrapper>
					<p className="text-xs font-medium">الثلاثــاء, 10 ينـاير 2025</p>
				</div>
			</CardHeader>
			<CardContent>
				<h2 className="font-bold text-2xl mb-6">عائلة السديري</h2>
				<p className="text-gray leading-8">
					عائلة معروفة بتاريخها وامتدادها الاجتماعي وبروز عدد من الشخصيات
					المؤثرة عبر أجيال متعددة.
				</p>
			</CardContent>

			<CardFooter className="mt-auto">
				<DownloadButton />
			</CardFooter>
		</Card>
	);
}
