import type { AppFormField } from "@/components/shared/app-form/AppForm";
import AppForm from "@/components/shared/app-form/AppForm";
import { MessageCircleMoreIcon } from "lucide-react";

export default function ContactUsForm() {
	const fields: AppFormField[] = [
		{
			name: "name",
			tabId: 1,
			type: "text",
			label: "اسم مقدم الطلب",
			isRequired: true,
			placeholder: "أكتب اسم مقدم الطلب هنــا ...",
		},
		{
			name: "phone",
			tabId: 1,
			type: "tel",
			label: "رقم التواصل",
			isRequired: true,
			placeholder: "أكتب رقم التواصل هنــا ...",
		},
		{
			name: "message",
			tabId: 1,
			type: "textarea",
			label: "الرسالة",
			isRequired: true,
			placeholder: "أكتب الرسالة هنــا ...",
		},
	];

	return (
		<AppForm
			fields={fields}
			tabs={[{ id: 1, name: "1 — معلومات أساسية" }]}
			info={{
				title: "طلب التواصل.",
				desc: "تتيح هذه الخدمة لالفراد العائلة طلب التواصل مع المختصين لإلدارة الموقع",
				Icon: MessageCircleMoreIcon,
			}}
			route="/contact-requests"
			messages={{
				title: "تم استلام طلبك بنجاح ..",
				desc: "تم استلام طلبك بنجاح، وسيتم دراسته والتواصل معك قريبًا إن شاء الله عبر رقم الجوال المدخل لتحديثكم عن حالة الطلب",
			}}
		/>
	);
}
