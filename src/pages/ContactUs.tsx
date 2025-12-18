import Footer from "@/components/shared/Footer";
import ImageHeroWrapper from "@/components/shared/ImageHeroWrapper";
import Navbar from "@/components/shared/Navbar";
import { MailIcon, PhoneCallIcon } from "lucide-react";
import ContactUsForm from "./forms/ContactUsForm";
import SectionHeader from "@/components/shared/SectionHeader";
import type { Gallery } from "@/types";
import Loading from "./Loading";
import useAppFetch from "@/hooks/use-app-fetch";

export default function ContactUs() {
	const { data, isLoading } = useAppFetch<{
		gallery: (Gallery & { email: string; phone: string })[];
	}>({
		route: "/contact-us",
	});

	if (isLoading) return <Loading />;

	const gallery = data?.data?.gallery?.[0];

	return (
		<main>
			<Navbar />

			<ImageHeroWrapper className="relative" src={gallery?.image}>
				<div className="absolute flex flex-col md:flex-row justify-between gap-3 md:items-end bottom-10 inset-x-0 w-full container">
					{/* Text Info */}
					<SectionHeader
						split
						title={gallery?.title ?? "إتصل بنـــا !"}
						desc={
							gallery?.description ??
							"نرحّب بتواصلكم ونسعد بالإجابة عن استفساراتكم وتقديم الدعم الذي تحتاجونه .."
						}
					/>
					{/* Contact Info */}
					<div
						className="text-white space-y-3"
						data-aos="fade-left"
						data-aos-duration="1000"
						data-aos-delay="200"
					>
						<div className="text-lg flex gap-2 justify-end items-center lg:text-2xl font-semibold">
							<p>{gallery?.email}</p>
							<MailIcon />
						</div>
						<div className="text-lg flex gap-2 justify-end items-center lg:text-2xl font-semibold">
							<p>{gallery?.phone}</p>
							<PhoneCallIcon />
						</div>
					</div>
				</div>
			</ImageHeroWrapper>

			<ContactUsForm />
			<Footer />
		</main>
	);
}
