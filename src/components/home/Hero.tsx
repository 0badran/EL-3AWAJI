import * as react from "react";

import cover from "@/assets/images/cover.png";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
	type CarouselApi,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "../shared/Image";

export default function Hero() {
	const [api, setApi] = react.useState<CarouselApi>();
	const [current, setCurrent] = react.useState(0);
	const [count, setCount] = react.useState(0);

	react.useEffect(() => {
		if (!api) {
			return;
		}

		setCount(api.scrollSnapList().length);
		setCurrent(api.selectedScrollSnap() + 1);

		api.on("select", () => {
			setCurrent(api.selectedScrollSnap() + 1);
		});
	}, [api]);

	return (
		<div className="w-full relative">
			<Carousel
				opts={{
					direction: "rtl",
				}}
				setApi={setApi}
			>
				<CarouselContent>
					{Array.from({ length: 5 }).map((_, index) => (
						<CarouselItem key={index}>
							{/* Calc navbar h and minus it from hero */}
							<Image
								src={cover}
								alt="cover img"
								className="h-[calc(100vh-80px)] md:h-[calc(100vh-120px)] object-cover"
							/>
						</CarouselItem>
					))}
				</CarouselContent>
			</Carousel>

			{/* Next & Prev Buttons */}
			<div className="flex items-center absolute gap-2 z-10 bottom-10 end-5 md:end-10">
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

			{/* Dots  */}
			<div className="flex items-center absolute gap-2 z-10 bottom-13 start-5 md:start-10">
				{Array.from({ length: count }).map((_, i) => (
					<span
						key={i}
						className={cn(
							"w-2 h-2 rounded-full bg-white",
							current === i + 1 ? "w-6" : ""
						)}
					/>
				))}
			</div>
		</div>
	);
}
