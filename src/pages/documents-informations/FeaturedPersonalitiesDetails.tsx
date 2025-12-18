import { AppBreadcrumb } from "@/components/shared/AppBreadcrumbs";
import Footer from "@/components/shared/Footer";
import Image from "@/components/shared/Image";
import Navbar from "@/components/shared/Navbar";
import useAppFetch from "@/hooks/use-app-fetch";
import type { FeaturedPersonaltiesItem } from "@/types";
import { CalendarIcon, TimerIcon } from "lucide-react";
import { useParams } from "react-router";
import Loading from "../Loading";

export default function FeaturedPersonalitiesDetails() {
	const { id } = useParams();
	const { data, isLoading } = useAppFetch<FeaturedPersonaltiesItem>({
		route: "/featuredPersonalties/" + id,
	});

	if (isLoading) return <Loading />;

	const item = data?.data;

	return (
		<main className="space-y-20">
			<Navbar shadow={false} />

			<section className="container text-center">
				<AppBreadcrumb
					items={[
						{ label: "وثائق ومعلومات", href: "/documents" },
						{
							label: "شخصيات بارزة",
							href: "/documents/featured-personalities",
						},
						{
							label: item?.fullNameTitle ?? "",
							href: "/documents/featured-personalities/" + id,
						},
					]}
				/>

				{/* Header */}
				<div
					className="space-y-5 mt-10"
					data-aos="fade-up"
					data-aos-duration="1000"
				>
					<div className="flex justify-center items-center gap-4 font-extrabold">
						<div className="flex items-center gap-1 text-gray text-xs">
							<CalendarIcon size={12} className="stroke-3" />
							<span>{item?.date}</span>
						</div>
						<span className="text-gray-200">•</span>
						<div className="flex items-center gap-1 text-green text-xs">
							<TimerIcon size={12} className="stroke-3" />
							<span>{item?.since}</span>
						</div>
					</div>
					<h1 className="text-3xl md:text-5xl mb-6">{item?.fullNameTitle}</h1>
				</div>

				{/* Image */}
				<div
					className="max-w-sm rounded-4xl mb-10 mx-auto overflow-hidden"
					data-aos="fade-up"
					data-aos-duration="1000"
					data-aos-delay={200}
				>
					<Image src={item?.photo} alt={item?.fullNameTitle} />
				</div>
				<div dangerouslySetInnerHTML={{ __html: item?.description ?? "" }} />
			</section>

			<Footer />
		</main>
	);
}

// Sections exist in figma but not return from API

/* 
	// Social
	<div
		className="flex flex-col items-center mt-14 space-y-4"
		data-aos="fade-up"
		data-aos-duration="1000"
		data-aos-delay={1200}
	>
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
	</div>;
*/
