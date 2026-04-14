import AppForm, {
	type AppFormProps,
} from "@/components/shared/app-form/AppForm";
import { UserRoundMinus } from "lucide-react";

export default function Obituary() {
	const fields: AppFormProps["fields"] = [
		{
			name: "deceased_name",
			tabId: 1,
			type: "text",
			isRequired: true,
			label: "اسم المتوفى / المتوفية",
			full: true,
			placeholder: "أكتب اسم المتوفى / المتوفية هنــا ...",
		},
		{
			name: "prayer_place",
			tabId: 1,
			type: "text",
			isRequired: true,
			label: "مكان الصلاة",
			placeholder: "أكتب مكان الصلاة هنــا ...",
		},
		{
			name: "prayer_time",
			tabId: 1,
			type: "select",
			isRequired: true,
			label: "وقت الصلاة",
			placeholder: "اختر وقت الصلاة هنــا ...",
			selectOptions: [
				{ label: "الفجر", value: "الفجر" },
				{ label: "الظهر", value: "الظهر" },
				{ label: "العصر", value: "العصر" },
				{ label: "المغرب", value: "المغرب" },
				{ label: "العشاء", value: "العشاء" },
			],
		},
		{
			name: "date",
			tabId: 1,
			type: "date",
			isRequired: true,
			label: "التاريخ",
			placeholder: "اختار التاريخ هنــا ...",
		},
		{
			name: "city",
			tabId: 1,
			type: "text",
			isRequired: true,
			label: "المدينة",
			placeholder: "أكتب المدينة هنــا ...",
		},
		{
			name: "district",
			tabId: 1,
			type: "text",
			isRequired: true,
			label: "الحي",
			placeholder: "أكتب الحي هنــا ...",
		},
		{
			name: "mosque_name",
			tabId: 1,
			type: "text",
			isRequired: true,
			label: "اسم الجامع",
			placeholder: "أكتب اسم الجامع هنــا ...",
		},
		{
			name: "burial_place",
			tabId: 1,
			type: "text",
			isRequired: true,
			label: "مكان الدفن",
			placeholder: "أكتب مكان الدفن هنــا ...",
		},
		{
			name: "men_condolence_place",
			tabId: 2,
			type: "text",
			label: "موقع عزاء الرجال",
			placeholder: "أكتب موقع عزاء الرجال هنــا ...",
		},
		{
			name: "women_condolence_place",
			tabId: 2,
			type: "text",
			label: "موقع عزاء النساء",
			placeholder: "أكتب موقع عزاء النساء هنــا ...",
		},
		{
			name: "contact_person1_name",
			tabId: 2,
			type: "text",
			label: "الاسم الأول",
			placeholder: "أكتب الاسم الأول هنــا ...",
		},
		{
			name: "contact_person1_phone",
			tabId: 2,
			type: "tel",
			label: "رقم الجوال الأول",
			placeholder: "أكتب رقم الجوال الأول هنــا ...",
		},
		{
			name: "contact_person2_name",
			tabId: 2,
			type: "text",
			label: "الاسم الثاني",
			placeholder: "أكتب اسم الجامع هنــا ...",
		},
		{
			name: "contact_person2_phone",
			tabId: 2,
			type: "tel",
			label: "رقم الجوال الثاني",
			placeholder: "أكتب رقم الجوال الثاني هنــا ...",
		},
		{
			name: "applicant_name",
			tabId: 3,
			type: "text",
			label: "اسم مقدم الطلب",
			isRequired: true,
			placeholder: "أكتب اسم مقدم الطلب هنــا ...",
		},
		{
			name: "applicant_phone",
			tabId: 3,
			type: "tel",
			label: "رقم التواصل",
			isRequired: true,
			placeholder: "أكتب رقم التواصل هنــا ...",
		},
	];

	const tabs: AppFormProps["tabs"] = [
		{ id: 1, name: "1 — معلومات المتوفّى والصلاة" },
		{ id: 2, name: "2 — العزاء وبيانات التواصل" },
		{ id: 3, name: "3 — بيانات مقدم الطلب والتأكيد" },
	];

	return (
		<AppForm
			fields={fields}
			tabs={tabs}
			info={{
				title: "نعي",
				desc: "من خالل هذه الخدمة يمكنكم طلب ابالغ وفاة ألحد أفراد االسرة.",
				Icon: UserRoundMinus,
			}}
			route="/obituaries"
			messages={{
				title:
					"أحر التعازي وأصدق المواساة في فقيدكم. نسأل الله أن يتغمده بواسع رحمته ويسكنه فسيح جناته، ويلهمكم الصبر والسلوان إنا لله وإنا إليه راجعون",
				desc: "كما نود إبلاغك بأنه قد تم استلام طلبك ونعمل حاليًا على معالجته، ستصلك رسالة تأكيد أو تحديث قريبًا إن شاء الله عبر رقم الجوال المدخل.",
			}}
		/>
	);
}
