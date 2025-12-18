import AppForm, {
	type AppFormField,
} from "@/components/shared/app-form/AppForm";
import { HandHeartIcon } from "lucide-react";

export default function SupportRequest() {
	const tabs = [
		{
			id: 1,
			name: "معلومات أساسية",
		},
	];

	const info = {
		title: "طلب دعم.",
		desc: "من خلال هذه الخدمة يمكن طلب مساعدة لك أو لشخص آخر من أفراد الأسرة.",
		Icon: HandHeartIcon,
	};

	const fields: AppFormField[] = [
		{
			name: "name",
			label: "الاسم",
			placeholder: "أكتب الاسم هنــا ...",
			type: "text",
			tabId: 1,
			isRequired: true,
		},
		{
			name: "applicant_name",
			label: "اسم مقدم الطلب",
			placeholder: "أكتب اسم مقدم الطلب هنــا ...",
			type: "text",
			tabId: 1,
			isRequired: true,
		},
		{
			name: "type",
			label: "نوع الدعم المطلوب",
			placeholder: "اختر نوع الدعم المطلوب هنــا ...",
			type: "select",
			tabId: 1,
			isRequired: true,
			selectOptions: [
				{ label: "مالي", value: "مالي" },
				{ label: "مكان", value: "مكان" },
			],
		},
		{
			name: "applicant_phone",
			label: "رقم التواصل",
			placeholder: "05X XXX XXXX",
			type: "text",
			tabId: 1,
			isRequired: true,
		},

		{
			name: "description",
			label: "وصف طلب الدعم",
			placeholder: "أكتب وصف طلب الدعم هنــا ...",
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
			route="/support-requests"
		/>
	);
}
