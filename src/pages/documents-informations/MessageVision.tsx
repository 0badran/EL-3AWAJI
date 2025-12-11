import { AppBreadcrumb } from "@/components/shared/AppBreadcrumbs";
import Image from "@/components/shared/Image";
import Navbar from "@/components/shared/Navbar";
import SearchInput from "@/components/shared/SearchInput";
import SectionHeader from "@/components/shared/SectionHeader";
import { Button } from "@/components/ui/button";
import visionCover from "@/assets/images/vision.webp";
import messageCover from "@/assets/images/message.webp";
import Footer from "@/components/shared/Footer";

export default function MessageVision() {
	return (
		<main className="space-y-20">
			<Navbar shadow={false} />

			<section className="w-full container mt-5">
				{/* Header */}
				<AppBreadcrumb
					items={[
						{ label: "وثائق ومعلومات", href: "/documents" },
						{ label: "الرسالة والرؤية", href: "/documents/family-history" },
					]}
				/>
				<div className="flex md:flex-row flex-col gap-4 justify-between items-center mt-5 mb-10">
					<SectionHeader
						title="الرسالة والرؤية. !"
						desc="يمثل هذا القسم المرجع الذي تستند إليه الأسرة في توجهاتها وتنظيم أعمالها .."
					/>

					<SearchInput />
				</div>

				{/* Vision Section */}
				<div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center mb-30">
					{/* Image */}
					<div>
						<Image
							src={visionCover}
							alt="vision"
							width={700}
							height={500}
							className="rounded-xl object-cover w-full h-auto shadow-sm"
						/>
					</div>

					{/* Text */}
					<div className="text-right space-y-4">
						<Button className="px-4 py-1 rounded-full bg-gradient w-fit ml-auto">
							الرؤية
						</Button>
						<h2 className="text-3xl md:text-4xl font-extrabold leading-snug">
							الرؤية ... الاستراتيجية
							<br /> للأسرة !
						</h2>
						<p className="text-gray font-medium leading-relaxed text-lg">
							أن تكون الأسرة نموذجاً لفهمها في الترابط، والوعي، والمشاركة
							الإيجابية، مع حضور فعال يعكس هويتها ويسهم في بناء مجتمع متماسك عبر
							الأجيال.
						</p>
					</div>
				</div>

				{/* Message Section */}
				<div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
					{/* Text */}
					<div className="text-right space-y-4">
						<Button className="px-4 py-1 rounded-full bg-gradient w-fit ml-auto">
							الرسالة
						</Button>
						<h2 className="text-3xl md:text-4xl font-extrabold leading-snug">
							الرسالة ... الاستراتيجية
							<br /> للأسرة !
						</h2>
						<p className="text-gray-700 font-medium leading-relaxed text-lg">
							تهدف إلى توثيق الروابط العائلية، وتنمية روح الانتماء، وتوثيق
							الحكايات والمناسبات واللحظات التي تشكل جزءاً من ذاكرة الأسرة
							وهويتها، مع توفير منصات تجمع الجميع في إطار من الود والتواصل.
						</p>
					</div>

					{/* Image */}
					<div>
						<Image
							src={messageCover}
							alt="message"
							width={700}
							height={500}
							className="rounded-xl object-cover w-full h-auto shadow-sm"
						/>
					</div>
				</div>
			</section>
			<Footer />
		</main>
	);
}
