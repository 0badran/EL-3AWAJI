import FamilyDocumentsIcon from "@/components/icons/FamilyDocumentsIcon";
import FamilyHistoryIcon from "@/components/icons/FamilyHistoryIcon";
import FeaturedPersonalitiesIcon from "@/components/icons/FeaturedPersonalitiesIcon";
import MessageVisionIcon from "@/components/icons/MessageVisionIcon";
import {
	Baby,
	FileText,
	Gem,
	HandHeart,
	MessageCircleMoreIcon,
	PartyPopper,
	UserRoundMinus,
	UsersRound
} from "lucide-react";
const familyDocuments = [
	{
		Icon: FamilyDocumentsIcon,
		buttonLabel: "عرض الوثائق",
		title: "وثائق العائلة.",
		desc: "مجموعة من الوثائق الرسمية والتاريخية التي توثق إنجازات العائلة ومناسباتها.",
		href: "/documents/family-documents",
	},
	{
		Icon: FamilyHistoryIcon,
		buttonLabel: "قراءة التاريخ",
		title: "تاريخ العائلة.",
		desc: "رحلة طويلة من العطاء والإرث منذ الأجداد حتى اليوم، تُروى عبر صفحات الزمن.",
		href: "/documents/family-history",
	},
	{
		Icon: FeaturedPersonalitiesIcon,
		title: "شخصيات بارزة.",
		desc: "نُسلّط الضوء على أفراد العائلة الذين تركوا بصمتهم في المجتمع والعلم والخدمة العامة.",
		buttonLabel: "اكتشف الشخصيات",
		href: "/documents/featured-personalities",
	},
	{
		Icon: MessageVisionIcon,
		buttonLabel: "عرض الرسالة و الرؤية",
		title: "الرسالة والرؤية",
		desc: "قيم العائلة، وأهدافها في الحفاظ على الروابط وتعزيز الانتماء بين أفرادها.",
		href: "/documents/message-vision",
	},
];

const familyServices = [
	{
		title: "تهنئة.",
		desc: "شارك التهاني في المناسبات السعيدة.",
		icon: PartyPopper,
		button: "إرسال تهنئة",
		href: "congratulations",
	},
	{
		title: "دعوة زواج.",
		desc: "وجه دعوة رسمية لأفراد العائلة لحضور الزواج.",
		icon: Gem,
		button: "إرسال دعوة",
		href: "wedding-invitation",
	},
	{
		title: "نعي.",
		desc: "أعلن وفاة أحد أفراد الأسرة وشارك معلومات العزاء والفُقراء.",
		icon: UserRoundMinus,
		button: "تقديم نعي",
		href: "obituary",
	},
	{
		title: "إضافة مولود.",
		desc: "أضف المولود الجديد إلى شجرة العائلة.",
		icon: Baby,
		button: "إضافة مولود",
		href: "newborn",
	},
	{
		title: "تسجيل الأسرة.",
		desc: "سجل بياناتك وانضم إلى الأسرة إلكترونياً.",
		icon: UsersRound,
		button: "بدء التسجيل",
		href: "family-registration",
	},
	{
		title: "طلب دعم.",
		desc: "قدّم أي طلب مساعدة من صندوق الأسرة.",
		icon: HandHeart,
		button: "طلب دعم",
		href: "support-request",
	},
	{
		title: "إضافة فعاليات/مناسبات.",
		desc: "إضافة فعالية أو مناسبة مميزة مهم لأفراد العائلة.",
		icon: PartyPopper,
		button: "إضافة فعالية أو مناسبة",
		href: "event",
	},
	{
		title: "تسجيل وثائق.",
		desc: "يمكنكم طلب إضافة أو تحرير وثائق تخص أحد أفراد العائلة.",
		icon: FileText,
		button: "بدء التسجيل",
		href: "document",
	},
	{
		title: "طلب التواصل.",
		desc: "طلب التواصل مع المشرفين لإدارة الموقع.",
		icon: MessageCircleMoreIcon,
		button: "طلب التواصل",
		href: "contact-request",
	},
];

export { familyDocuments, familyServices };

