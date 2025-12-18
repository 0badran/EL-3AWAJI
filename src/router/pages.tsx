import App from "@/App";
import ContactUs from "@/pages/ContactUs";
import Documents from "@/pages/documents-informations/Documents";
import FamilyDocuments from "@/pages/documents-informations/FamilyDocuments";
import FamilyHistory from "@/pages/documents-informations/FamilyHistory";
import FeaturedPersonalities from "@/pages/documents-informations/FeaturedPersonalities";
import FeaturedPersonalitiesDetails from "@/pages/documents-informations/FeaturedPersonalitiesDetails";
import MessageVision from "@/pages/documents-informations/MessageVision";
import Error from "@/pages/Error";
import FamilyMagazine from "@/pages/FamilyMagazine";
import FamilyNews from "@/pages/FamilyNews";
import Congratulation from "@/pages/forms/Congratulation";
import ContactUsForm from "@/pages/forms/ContactUsForm";
import DocumentForm from "@/pages/forms/DocumentForm";
import EventForm from "@/pages/forms/EventForm";
import FamilyRegistration from "@/pages/forms/FamilyRegistration";
import Newborn from "@/pages/forms/Newborn";
import Obituary from "@/pages/forms/Obituary";
import SupportRequest from "@/pages/forms/SupportRequest";
import WeddingInvitation from "@/pages/forms/WeddingInvitation";
import NotFound from "@/pages/NotFound";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import RootLayout from "@/pages/RootLayout";
import TermsConditions from "@/pages/TermsConditions";
import { createBrowserRouter } from "react-router";

const router = createBrowserRouter([
	{
		path: "/",
		element: <RootLayout />,
		errorElement: <Error />,
		children: [
			{ index: true, element: <App /> },

			{ path: "contact", element: <ContactUs /> },
			{ path: "news", element: <FamilyNews /> },
			{ path: "magazine", element: <FamilyMagazine /> },

			{
				path: "documents",
				children: [
					{ index: true, element: <Documents /> },
					{ path: "family-documents", element: <FamilyDocuments /> },
					{
						path: "featured-personalities",
						element: <FeaturedPersonalities />,
					},
					{
						path: "featured-personalities/:id",
						element: <FeaturedPersonalitiesDetails />,
					},
					{ path: "family-history", element: <FamilyHistory /> },
					{ path: "message-vision", element: <MessageVision /> },
				],
			},

			{
				path: "forms",
				children: [
					{ path: "obituary", element: <Obituary /> },
					{ path: "congratulations", element: <Congratulation /> },
					{ path: "newborn", element: <Newborn /> },
					{ path: "wedding-invitation", element: <WeddingInvitation /> },
					{ path: "family-registration", element: <FamilyRegistration /> },
					{ path: "support-request", element: <SupportRequest /> },
					{ path: "event", element: <EventForm /> },
					{ path: "document", element: <DocumentForm /> },
					{ path: "contact-request", element: <ContactUsForm /> },
				],
			},

			{ path: "terms-conditions", element: <TermsConditions /> },
			{ path: "privacy-policy", element: <PrivacyPolicy /> },

			{ path: "*", element: <NotFound /> },
		],
	},
]);

export default router;
