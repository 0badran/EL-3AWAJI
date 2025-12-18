import { AppBreadcrumb } from "@/components/shared/AppBreadcrumbs";
import Footer from "@/components/shared/Footer";
import Navbar from "@/components/shared/Navbar";
import SectionHeader from "@/components/shared/SectionHeader";
import useAppFetch from "@/hooks/use-app-fetch";
import Loading from "./Loading";
export interface PrivacyPolicyResponse {
	privacy_policy: string;
}
export default function PrivacyPolicy() {
	const api = useAppFetch<PrivacyPolicyResponse>({
		route: "/privacy-policy",
	});

	if (api.isLoading) return <Loading />;
	const data = api.data?.data?.privacy_policy;

	return (
		<main className="space-y-20">
			<Navbar shadow={false} />
			<section className="container mt-5">
				<AppBreadcrumb
					items={[{ label: "سيــاسة الخصــوصية", href: "/privacy-policy" }]}
				/>
				<div className="mt-10 mb-14">
					<SectionHeader
						title="سيــاسة الخصــوصية !"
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
