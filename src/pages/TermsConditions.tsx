import { AppBreadcrumb } from "@/components/shared/AppBreadcrumbs";
import Footer from "@/components/shared/Footer";
import Navbar from "@/components/shared/Navbar";
import SectionHeader from "@/components/shared/SectionHeader";
import useAppFetch from "@/hooks/use-app-fetch";
import Loading from "./Loading";
export interface TermsAndConditionsResponse {
	terms_and_conditions: string;
}

export default function TermsConditions() {
	const api = useAppFetch<TermsAndConditionsResponse>({
		route: "/terms-and-conditions",
	});

	if (api.isLoading) return <Loading />;
	const data = api.data?.data?.terms_and_conditions;

	return (
		<main className="space-y-20">
			<Navbar shadow={false} />
			<section className="container mt-5">
				<AppBreadcrumb
					items={[
						{ label: "الشـــروط و الأحكــــام", href: "/terms-conditions" },
					]}
				/>
				<div className="mt-10 mb-14">
					<SectionHeader
						title="الشـــروط و الأحكــــام !"
						desc="تهدف هذه المنصة إلى توفير مساحة منظمة وموثوقة تجمع أفراد الأسرة وتتيح لهم الاستفادة من الخدمات والمعلومات .."
						align="center"
					/>
				</div>
				<div
					className="leading-loose"
					dangerouslySetInnerHTML={{ __html: data ?? "" }}
				/>
			</section>

			<Footer />
		</main>
	);
}
