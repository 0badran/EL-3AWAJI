import SnapchatIcon from "@/components/icons/SnapchatIcon";
import TiktokIcon from "@/components/icons/TiktokIcon";
import { AppBreadcrumb } from "@/components/shared/AppBreadcrumbs";
import Footer from "@/components/shared/Footer";
import Image from "@/components/shared/Image";
import Navbar from "@/components/shared/Navbar";
import {
	CalendarIcon,
	FacebookIcon,
	InstagramIcon,
	LinkedinIcon,
	TimerIcon,
	TwitterIcon,
} from "lucide-react";
import { Link } from "react-router";

export default function FamilyHistory() {
	return (
		<main className="space-y-20">
			<Navbar shadow={false} />
			<section className="container text-center">
				<AppBreadcrumb
					items={[
						{ label: "وثائق ومعلومات", href: "/documents" },
						{ label: "تاريخ العائلة", href: "/documents/family-history" },
					]}
				/>

				{/* Header */}
				<div className="space-y-5 mt-10">
					<div className="flex justify-center items-center gap-4 font-extrabold">
						<div className="flex items-center gap-1 text-gray text-xs">
							<CalendarIcon size={12} className="stroke-3" />
							<span>12 ينـــاير, 2025. الثـلاثــاء</span>
						</div>
						<div className="flex items-center gap-1 text-green text-xs">
							<TimerIcon size={12} className="stroke-3" />
							<span>12 د</span>
						</div>
					</div>
					<h1 className="text-3xl md:text-5xl mb-6">
						البدايات الأولى لظهور العائلة <br />
						في المنطقة !.
					</h1>
				</div>
				{/* Image */}
				<div className="rounded-4xl mb-10 w-full h-75 md:h-100 xl:h-150 overflow-hidden">
					<Image
						src="/image.png"
						alt="profile"
						className="size-full object-cover"
					/>
				</div>
				{/* Info Sections */}
				<div className="w-full space-y-10 text-right">
					{[1, 2, 3, 4].map((item) => (
						<div key={item} className="space-y-3">
							<h2 className="text-2xl font-extrabold">
								البدايات الأولى لظهور العائلة في المنطقة :
							</h2>
							<p className="text-base font-medium leading-relaxed">
								تعود جذور العائلة إلى مطلع القرن الماضي حين بدأت أول الروابط
								بالتشكل بين الأفراد، التوسع مع مرور السنوات وتنتقل من تجمع محدود
								إلى امتداد اجتماعي أوسع.
							</p>
						</div>
					))}
				</div>
				{/* Timeline */}
				<div className="w-full max-w-4xl mt-10 text-right space-y-3">
					<h2 className="text-2xl font-extrabold">الفترة الزمنية :</h2>
					<p className="text-base font-medium flex items-center gap-2 text-gray-700">
						<span>1930 - 1900</span>
					</p>
				</div>

				{/* Image */}
				<div className="rounded-4xl mb-10 w-full h-75 md:h-100 xl:h-150 overflow-hidden mt-20">
					<Image
						src="/image.png"
						alt="profile"
						className="size-full object-cover"
					/>
				</div>
				{/* Info Sections */}
				<div className="w-full space-y-10 text-right">
					{[1, 2, 3, 4].map((item) => (
						<div key={item} className="space-y-3">
							<h2 className="text-2xl font-extrabold">
								البدايات الأولى لظهور العائلة في المنطقة :
							</h2>
							<p className="text-base font-medium leading-relaxed">
								تعود جذور العائلة إلى مطلع القرن الماضي حين بدأت أول الروابط
								بالتشكل بين الأفراد، التوسع مع مرور السنوات وتنتقل من تجمع محدود
								إلى امتداد اجتماعي أوسع.
							</p>
						</div>
					))}
				</div>
				{/* Timeline */}
				<div className="w-full max-w-4xl mt-10 text-right space-y-3">
					<h2 className="text-2xl font-extrabold">الفترة الزمنية :</h2>
					<p className="text-base font-medium flex items-center gap-2 text-gray-700">
						<span>1930 - 1900</span>
					</p>
				</div>
				{/* Social Icons */}
				<div className="flex flex-col items-center mt-14 space-y-4">
					<p className="font-medium text-gray">شارك هذا المقال على</p>
					<div className="flex gap-3 ">
						<Link
							to={"#"}
							className="bg-gray hover:bg-gray/90 rounded-full text-white p-2"
						>
							<FacebookIcon className="size-4" />
						</Link>
						<Link
							to={"#"}
							className="bg-gray hover:bg-gray/90 rounded-full text-white p-2"
						>
							<InstagramIcon className="size-4" />
						</Link>
						<Link
							to={"#"}
							className="bg-gray hover:bg-gray/90 rounded-full text-white p-2"
						>
							<TiktokIcon className="size-4" />
						</Link>
						<Link
							to={"#"}
							className="bg-gray hover:bg-gray/90 rounded-full text-white p-2"
						>
							<TwitterIcon className="size-4" />
						</Link>
						<Link
							to={"#"}
							className="bg-gray hover:bg-gray/90 rounded-full text-white p-2"
						>
							<LinkedinIcon className="size-4" />
						</Link>
						<Link
							to={"#"}
							className="bg-gray hover:bg-gray/90 rounded-full text-white p-2"
						>
							<SnapchatIcon className="size-4" />
						</Link>
					</div>
				</div>
			</section>
			<Footer />
		</main>
	);
}
