import Footer from "@/components/shared/Footer";
import HeroWrapper from "@/components/shared/HeroWrapper";
import Image from "@/components/shared/Image";
import Navbar from "@/components/shared/Navbar";
import { MailIcon, PhoneCallIcon } from "lucide-react";
import ContactUsForm from "./forms/ContactUsForm";

export default function ContactUs() {
	return (
		<main>
			<Navbar />
			<HeroWrapper className="relative bg-gradient">
				<Image src="size-full" />
				<div className="absolute flex flex-col md:flex-row justify-between gap-3 md:items-end bottom-10 inset-x-0 w-full container">
					<div className="text-white">
						<h3 className="text-2xl sm:text-3xl md:text-6xl mb-3 md:mb-5">
							إتصل <br />
							بنـــا !
						</h3>
						<p className="font-medium text-sm sm:text-base md:text-lg">
							نرحّب بتواصلكم ونسعد بالإجابة عن استفساراتكم وتقديم الدعم الذي
							تحتاجونه ..
						</p>
					</div>
					<div className="text-white">
						<div className="text-lg flex gap-2 justify-end items-center lg:text-2xl font-semibold">
							<p>el-3awaji@Contact.com</p>
							<MailIcon />
						</div>
						<div className="text-lg flex gap-2 justify-end items-center lg:text-2xl font-semibold">
							<p>+966 54 887 6033</p>
							<PhoneCallIcon />
						</div>
					</div>
				</div>
			</HeroWrapper>

			<ContactUsForm />
			<Footer />
		</main>
	);
}
