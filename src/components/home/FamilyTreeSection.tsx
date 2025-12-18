import { TreePine } from "lucide-react";
import DownloadButton from "../shared/DownloadButton";
import SectionHeader from "../shared/SectionHeader";
import { Card } from "../ui/card";

export default function FamilyTreeSection() {
	return (
		<section className="text-center container">
			{/* Main header */}
			<SectionHeader
				title="شجرة العائلة!"
				desc="شجرة العائلة – فخر وعز لنا – صورة لشجرة العائلة – يمكنكم تحميل النسخة الإلكترونية من خلال الضغط هناك."
				align="center"
				data-aos="fade-down" // animate header from top
				data-aos-duration="1000"
			/>

			{/* Family tree card */}
			<Card
				className="bg-gray-100 w-full mt-10"
				data-aos="fade-up" // animate card from bottom
				data-aos-duration="1000"
				data-aos-delay={200} // slight delay after header
			>
				{/* Tree icon / illustration */}
				<div
					className="size-21 bg-white rounded-4xl flex items-center justify-center mx-auto"
					data-aos="zoom-in" // zoom in effect
					data-aos-duration="1000"
					data-aos-delay={300} // delay after card animation
				>
					<TreePine className="size-11" />
				</div>

				{/* Subheader */}
				<SectionHeader
					title="شجرة العائلة — فخرٌ وعزّ لنا جميعًا"
					desc="من الجذور العريقة إلى الفروع الممتدة، نحكي قصة أجيالنا عبر الأجيال. اكتشف الشجرة الجينية التي توثق سلفنا وواسطنا وماضينا المجيد. هنا تبدأ الحكاية التي لا تنتهي."
					align="center"
					data-aos="fade-up"
					data-aos-duration="1000"
					data-aos-delay={400}
				/>

				{/* Download button */}
				<DownloadButton
					route="/home/familyTree/download"
					className="w-fit mx-auto"
					data-aos="fade-up"
					data-aos-duration="1000"
					data-aos-delay={500}
				/>
			</Card>
		</section>
	);
}
