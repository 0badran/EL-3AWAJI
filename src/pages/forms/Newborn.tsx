import AppForm, {
	type AppFormField,
} from "@/components/shared/app-form/AppForm";
import { BabyIcon } from "lucide-react";

export default function Newborn() {
	const tabs = [
		{
			id: 1,
			name: "بيانات المولود",
		},
	];

	const info = {
		title: "إضافة مولود لشجرة العائلة",
		desc: "من خلال هذه الخدمة يمكنكم طلب إضافة مولود لشجرة العائلة",
		Icon: BabyIcon,
	};

	const fields: AppFormField[] = [
		{
			name: "first_name",
			label: "اسم المولود",
			placeholder: "اكتب اسم المولود هنا ...",
			type: "text",
			tabId: 1,
			isRequired: true,
		},
		{
			name: "nickname",
			label: "اللقب",
			placeholder: "اكتب اللقب هنا ...",
			type: "text",
			tabId: 1,
			isRequired: true,
		},
		{
			name: "father_name",
			label: "اسم الأب",
			placeholder: "اكتب اسم الأب هنا ...",
			type: "text",
			tabId: 1,
			isRequired: true,
		},
		{
			name: "family_name",
			label: "اسم العائلة",
			placeholder: "اكتب اسم العائلة هنا ...",
			type: "text",
			tabId: 1,
			isRequired: true,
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
			name: "applicant_phone",
			label: "رقم التواصل",
			placeholder: "اكتب رقم التواصل هنا ...",
			type: "text",
			tabId: 1,
			isRequired: true,
		},
	];

	return <AppForm fields={fields} tabs={tabs} info={info} />;
}
