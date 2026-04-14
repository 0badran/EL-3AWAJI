import { Outlet, useNavigation } from "react-router";
import Loading from "./Loading";
import { useEffect } from "react";
import Aos from "aos";
import ScrollToTopButton from "@/components/shared/ScrollToTopButton";
import { Toaster } from "@/components/ui/sonner";

export default function RootLayout() {
	const navigation = useNavigation();
	const isNavigating = Boolean(navigation.location);

	useEffect(() => {
		Aos.init({
			easing: "ease-in-out-cubic",
			once: true,
		});
	}, []);

	if (isNavigating) return <Loading />;

	return (
		<>
			<Outlet />
			<ScrollToTopButton />
			<Toaster position="top-center" />
		</>
	);
}
