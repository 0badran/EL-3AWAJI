import AppForm, {
	type AppFormField,
} from "@/components/shared/app-form/AppForm";
import { PartyPopper } from "lucide-react";

export default function Congratulation() {
	const tabs = [
		{
			id: 1,
			name: "بيانات التهنئة",
		},
	];

	const info = {
		title: "تهنئة",
		desc: "من خلال هذه الخدمة يمكنكم طلب تهنئة لأحد أفراد العائلة ..",
		Icon: PartyPopper,
	};

	const fields: AppFormField[] = [
		{
			name: "type",
			label: "نوع التهنئة",
			placeholder: "اختر نوع التهنئة هنا ...",
			type: "select",
			tabId: 1,
			isRequired: true,
			selectOptions: [
				{ label: "زواج", value: "زواج" },
				{ label: "مولود", value: "مولود" },
				{ label: "تخرج", value: "تخرج" },
				{ label: "ترقية", value: "ترقية" },
				{ label: "شراء منزل", value: "شراء منزل" },
			],
		},
		{
			name: "applicant_name",
			label: "اسم مقدم الطلب",
			placeholder: "اكتب اسم مقدم الطلب هنا ...",
			type: "text",
			tabId: 1,
			isRequired: true,
		},
		{
			name: "celebrant_name",
			label: "اسم المهنّأ",
			placeholder: "اكتب اسم المُهنّأ هنا ...",
			type: "text",
			tabId: 1,
			isRequired: true,
		},
		{
			name: "applicant_phone",
			label: "رقم التواصل",
			placeholder: "اكتب رقم التواصل هنا ...",
			type: "text",
			tabId: 1,
			isRequired: true,
		},
		{
			name: "description",
			label: "وصف التهنئة",
			placeholder: "اكتب وصف التهنئة هنا ...",
			type: "textarea",
			tabId: 1,
			isRequired: true,
		},
	];

	return (
		<AppForm
			fields={fields}
			tabs={tabs}
			info={info}
			route="/congratulations"
			messages={{
				title: "ألف مبروك، نسأل الله أن يديم عليكم الأفراح والمسرات",
				desc: "كما نود إبلاغك بأنه قد تم استلام طلبك ونعمل حاليًا على معالجته، ستصلك رسالة تأكيد أو تحديث قريبًا إن شاء الله عبر رقم الجوال المدخل",
			}}
		/>
	);
}
