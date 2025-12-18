import { AppBreadcrumb } from "@/components/shared/AppBreadcrumbs";
import Footer from "@/components/shared/Footer";
import Image from "@/components/shared/Image";
import Navbar from "@/components/shared/Navbar";
import SearchInput from "@/components/shared/SearchInput";
import SectionHeader from "@/components/shared/SectionHeader";
import { Button } from "@/components/ui/button";
import useAppFetch from "@/hooks/use-app-fetch";
import Loading from "../Loading";

export interface VisionMessageResponse {
	vision_message: {
		id: number;
		vision_title: string;
		vision_description: string;
		vision_image: string;
		message_title: string;
		message_description: string;
		message_image: string;
		created_at: string; // ISO datetime
		updated_at: string; // ISO datetime
	};
}

export default function MessageVision() {
	const api = useAppFetch<VisionMessageResponse>({
		route: "/vision-message",
	});

	if (api.isLoading) return <Loading />;

	const data = api.data?.data?.vision_message;

	return (
		<main className="space-y-20">
			<Navbar shadow={false} />

			<section className="w-full container mt-5">
				{/* Header */}
				<AppBreadcrumb
					items={[
						{ label: "وثائق ومعلومات", href: "/documents" },
						{ label: "الرسالة والرؤية", href: "/documents/message-vision" },
					]}
				/>
				<div
					className="flex md:flex-row flex-col gap-4 justify-between items-center mt-5 mb-10"
					data-aos="fade-up"
					data-aos-duration="1000"
				>
					<SectionHeader
						title="الرسالة والرؤية. !"
						desc="يمثل هذا القسم المرجع الذي تستند إليه الأسرة في توجهاتها وتنظيم أعمالها .."
					/>

					<SearchInput />
				</div>

				{/* Vision Section */}
				<div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center mb-30">
					{/* Image */}
					<div data-aos="fade-right" data-aos-duration="1000">
						<Image
							src={data?.vision_image}
							alt={data?.vision_title}
							width={700}
							height={500}
							className="rounded-xl object-cover w-full h-auto shadow-sm"
						/>
					</div>

					{/* Text */}
					<div
						className="text-right space-y-4"
						data-aos="fade-left"
						data-aos-duration="1000"
						data-aos-delay={200}
					>
						<Button className="px-4 py-1 rounded-full bg-gradient w-fit ml-auto">
							الرؤية
						</Button>
						<h2 className="text-3xl md:text-4xl font-extrabold leading-snug">
							{data?.vision_title}
						</h2>
						<p className="text-gray font-medium leading-relaxed text-lg">
							{data?.vision_description}
						</p>
					</div>
				</div>

				{/* Message Section */}
				<div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
					{/* Text */}
					<div
						className="text-right space-y-4"
						data-aos="fade-right"
						data-aos-duration="1000"
					>
						<Button className="px-4 py-1 rounded-full bg-gradient w-fit ml-auto">
							الرسالة
						</Button>
						<h2 className="text-3xl md:text-4xl font-extrabold leading-snug">
							{data?.message_title}
						</h2>
						<p className="text-gray font-medium leading-relaxed text-lg">
							{data?.message_description}
						</p>
					</div>

					{/* Image */}
					<div
						data-aos="fade-left"
						data-aos-duration="1000"
						data-aos-delay={200}
					>
						<Image
							src={data?.message_image}
							alt={data?.message_title}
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
