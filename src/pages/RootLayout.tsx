import { Outlet, useNavigation } from "react-router";
import Loading from "./Loading";
import { useEffect } from "react";
import Aos from "aos";

export default function RootLayout() {
	const navigation = useNavigation();
	const isNavigating = Boolean(navigation.location);

	useEffect(() => {
		Aos.init({
			duration: 1000,
			easing: "ease-out-cubic",
			once: true,
		});
	}, []);

	if (isNavigating) return <Loading />;

	return <Outlet />;
}
