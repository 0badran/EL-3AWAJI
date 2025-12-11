import { TreePine } from "lucide-react";
import DownloadButton from "../shared/DownloadButton";
import SectionHeader from "../shared/SectionHeader";
import { Card } from "../ui/card";

export default function FamilyTreeSection() {
	return (
		<section className="text-center container">
			<SectionHeader
				title="شجرة العائلة!"
				desc="					شجرة العائلة – فخر وعز لنا – صورة لشجرة العائلة – يمكنكم تحميل النسخة
					الإلكترونية من خلال الضغط هناك."
				align="center"
			/>

			<Card className="bg-gray-100 w-full mt-10">
				<div className="size-21 bg-white rounded-4xl flex items-center justify-center mx-auto">
					<TreePine className="size-11" />
				</div>

				<SectionHeader
					title="شجرة العائلة — فخرٌ وعزّ لنا جميعًا"
					desc="					من الجذور العريقة إلى الفروع الممتدة، نحكي قصة أجيالنا عبر الأجيال.
					اكتشف الشجرة الجينية التي توثق سلفنا وواسطنا وماضينا المجيد. هنا تبدأ
					الحكاية التي لا تنتهي."
					align="center"
				/>

				<DownloadButton className="w-fit mx-auto" />
			</Card>
		</section>
	);
}
