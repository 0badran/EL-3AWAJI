import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router/dom";
import { Toaster } from "sonner";
import ScrollToTopButton from "./components/shared/ScrollToTopButton";
import router from "./router/pages";
import "aos/dist/aos.css";
import "./index.css";

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<RouterProvider router={router} />
		<ScrollToTopButton />
		<Toaster position="top-center" />
	</StrictMode>
);
