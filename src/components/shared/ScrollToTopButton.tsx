import { Button } from "@/components/ui/button";
import { ArrowUp } from "lucide-react";
import { useState, useEffect } from "react";

export default function ScrollToTopButton() {
	const [visible, setVisible] = useState(false);

	// Show button after scrolling 300px
	useEffect(() => {
		const handleScroll = () => setVisible(window.scrollY > 300);
		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	const scrollToTop = () => {
		window.scrollTo({
			top: 0,
			behavior: "smooth",
		});
	};

	return (
		<Button
			onClick={scrollToTop}
			size="icon"
			className={`fixed bottom-5 cursor-pointer start-5 z-50 p-5 rounded-full transition-opacity duration-300 ${
				visible ? "opacity-100" : "opacity-0 pointer-events-none"
			} group`}
		>
			<ArrowUp
				className="transition-transform duration-300 group-hover:scale-125"
				size={20}
			/>
		</Button>
	);
}
