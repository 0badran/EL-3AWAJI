import { AppBreadcrumb } from "@/components/shared/AppBreadcrumbs";
import Footer from "@/components/shared/Footer";
import Image from "@/components/shared/Image";
import Navbar from "@/components/shared/Navbar";
import useAppFetch from "@/hooks/use-app-fetch";
import { CalendarIcon, TimerIcon } from "lucide-react";
import React from "react";
import Loading from "../Loading";

export interface FamilyHistoryResponse {
	family_history: {
		title: string;
		images: {
			description: string;
			image: string;
		}[];
		date: string;
		since: string;
	};
}

export default function FamilyHistory() {
	const api = useAppFetch<FamilyHistoryResponse>({
		route: "/family-history",
	});

	if (api.isLoading) return <Loading />;
	const data = api.data?.data?.family_history;

	return (
		<main className="space-y-20">
			<Navbar shadow={false} data-aos="fade-down" data-aos-duration="1000" />

			<section className="container text-center">
				<AppBreadcrumb
					items={[
						{ label: "وثائق ومعلومات", href: "/documents" },
						{ label: "تاريخ العائلة", href: "/documents/family-history" },
					]}
				/>

				{/* Header */}
				<div
					className="space-y-5 mt-10"
					data-aos="fade-up"
					data-aos-duration="500"
					data-aos-delay={200}
				>
					<div className="flex justify-center items-center gap-4 font-extrabold">
						<div className="flex items-center gap-1 text-gray text-xs">
							<CalendarIcon size={12} className="stroke-3" />
							<span>{data?.date}</span>
						</div>
						<div className="flex items-center gap-1 text-green text-xs">
							<TimerIcon size={12} className="stroke-3" />
							<span>{data?.since}</span>
						</div>
					</div>
					<h1 className="text-3xl md:text-5xl mb-6">{data?.title}</h1>
				</div>

				{data?.images.map((item, i) => (
					<React.Fragment key={i}>
						{/* Image */}
						<div
							className="rounded-4xl mb-10 w-full h-75 md:h-100 xl:h-150 overflow-hidden"
							data-aos="zoom-in"
							data-aos-duration="1000"
							data-aos-delay={300}
						>
							<Image
								src={item.image}
								alt={item.description}
								className="size-full object-cover"
							/>
						</div>

						{/* Info Sections */}
						<div
							className="w-full space-y-10 text-right"
							dangerouslySetInnerHTML={{ __html: item.description ?? "" }}
						/>
					</React.Fragment>
				))}
			</section>

			<Footer />
		</main>
	);
}
