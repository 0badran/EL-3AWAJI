import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardFooter,
	CardHeader,
} from "@/components/ui/card";
import { ArrowLeft, ArrowUpLeft } from "lucide-react";
import IconWrapper from "../shared/IconWrapper";
import SectionHeader from "../shared/SectionHeader";
import { familyServices } from "@/assets/data";
import { Link } from "react-router";

export default function FamilyServicesSection() {
	return (
		<section className="py-14 w-full bg-gray-100">
			{/* Section header */}
			<div className="container">
				<SectionHeader
					title="خدمات الأسرة – كل ما تحتاجه في مكان واحد !"
					desc="اكتشف الخدمات المخصصة لأفراد الأسرة من التهنئة والنعي، إلى التسجيل والدعم والمناسبات. تواصل، وشارك مناسباتك بسهولة."
					align="center"
				/>

				{/* Services grid */}
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
					{familyServices.map((item, index) => (
						<div
							key={index}
							data-aos="fade-up"
							data-aos-delay={index * 100} // staggered delay for smooth entrance
						>
							<Card>
								<CardHeader>
									<div className="flex justify-between items-center">
										{/* Icon */}
										<IconWrapper color="wallpaper">
											<item.icon className="size-10 stroke-1" />
										</IconWrapper>

										<ArrowUpLeft className="size-6 stroke-1" />
									</div>
								</CardHeader>

								<CardContent>
									<h3 className="text-xl font-bold mb-2">{item.title}</h3>
									<p className="text-gray text-sm line-clamp-1">{item.desc}</p>
								</CardContent>

								<CardFooter>
									<Link to={`/forms/${item.href}`} className="w-full">
										<Button className="w-full bg-gradient text-white cursor-pointer transition-colors duration-500 rounded-full">
											{item.button} <ArrowLeft strokeWidth={1} />
										</Button>
									</Link>
								</CardFooter>
							</Card>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
