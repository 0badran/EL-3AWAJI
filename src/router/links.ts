import { Home, Users, User, FileText, Mail } from "lucide-react";

export default [
	{
		name: "الرئيسية",
		icon: Home,
		href: "/",
	},
	{
		name: "أخبار العائلة",
		icon: Users,
		href: "/news",
	},
	{
		name: "مجلة العائلة",
		icon: User, // The image uses a User icon, though 'BookOpen' might fit the text meaning better.
		href: "/magazine",
	},
	{
		name: "وثائق ومعلومات",
		icon: FileText,
		href: "/documents",
	},
	{
		name: "إتصل بنا",
		icon: Mail,
		href: "/contact",
	},
];
