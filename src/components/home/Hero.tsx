import {
	Carousel,
	CarouselContent,
	CarouselItem,
	type CarouselApi,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import type { Gallery } from "@/types";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import ImageHeroWrapper from "../shared/ImageHeroWrapper";
import SectionHeader from "../shared/SectionHeader";

export default function Hero({ gallery }: { gallery?: Gallery[] }) {
	const [api, setApi] = useState<CarouselApi>();
	const [current, setCurrent] = useState(0);
	const [count, setCount] = useState(0);

	useEffect(() => {
		if (!api) return;

		setCount(api.scrollSnapList().length);
		setCurrent(api.selectedScrollSnap() + 1);

		api.on("select", () => {
			setCurrent(api.selectedScrollSnap() + 1);
		});
	}, [api]);

	// Empty state
	if (gallery?.length === 0)
		return (
			<ImageHeroWrapper className="relative" src={"#"}>
				<div
					className="absolute bottom-10 inset-x-0 w-full container"
					data-aos="fade-up"
					data-aos-duration="1000"
					data-aos-delay={200}
				>
					<SectionHeader
						split
						title="تجمع أفراد الأسرة في مكان واحد —"
						desc="منصة الأسرة الرقمية التي تُخلّد الذكريات، وتُسهّل التواصل، وتجمع خدماتنا في مكان واحد — من التهنئة إلى الدعوة، من التوثيق إلى الدعم، ومن الشجرة إلى التاريخ… إرثنا الآن بين أيدينا."
					/>
				</div>
			</ImageHeroWrapper>
		);

	return (
		<div className="w-full relative">
			<div className="flex justify-between absolute w-full container bottom-7 inset-x-0 z-10">
				{/* Dots */}
				<div
					data-aos="zoom-in"
					data-aos-delay="300"
					className="flex items-center gap-x-1"
				>
					{Array.from({ length: count }).map((_, i) => (
						<span
							key={i}
							className={cn(
								"h-2 rounded-full bg-white transition-all duration-300",
								current === i + 1 ? "w-6" : "w-2"
							)}
						/>
					))}
				</div>

				{/* Next & Prev Buttons */}
				<div
					data-aos="zoom-in"
					data-aos-delay="300"
					className="flex items-center gap-x-1"
				>
					<button
						onClick={() => api?.scrollPrev()}
						className="bg-gray p-2.5 rounded-full cursor-pointer hover:bg-gray/90 disabled:opacity-50"
						disabled={current === 1}
					>
						<ChevronRight size={16} className="text-white" />
					</button>

					<button
						onClick={() => api?.scrollNext()}
						className="bg-gray p-2.5 rounded-full cursor-pointer hover:bg-gray/90 disabled:opacity-50"
						disabled={current === count}
					>
						<ChevronLeft size={16} className="text-white" />
					</button>
				</div>
			</div>

			<Carousel
				opts={{
					direction: "rtl",
				}}
				plugins={[
					Autoplay({
						delay: 4000,
					}),
				]}
				setApi={setApi}
			>
				<CarouselContent>
					{gallery?.map((item, index) => (
						<CarouselItem key={index}>
							<ImageHeroWrapper
								src={item.image}
								data-aos="fade-in"
								data-aos-duration="1000"
							>
								<SectionHeader
									title={item.title}
									desc={item.description}
									className="absolute bottom-50 inset-x-0 w-full container"
								/>
							</ImageHeroWrapper>
						</CarouselItem>
					))}
				</CarouselContent>
			</Carousel>
		</div>
	);
}
