import AppForm, {
	type AppFormField,
} from "@/components/shared/app-form/AppForm";
import { GemIcon } from "lucide-react";

export default function WeddingInvitation() {
	const tabs = [
		{
			id: 1,
			name: "بيانات العائلتين",
		},
		{
			id: 2,
			name: "موقع الحفل وبيانات الدعوة",
		},
		{
			id: 3,
			name: "بيانات مقدم الطلب والتأكيد",
		},
	];

	const info = {
		title: "دعوة حفل زواج",
		desc: "من خلال هذه الخدمة يمكنكم طلب دعوة لحضور الزواج لأحد أفراد العائلة.",
		Icon: GemIcon,
	};

	const fieldsTab1: AppFormField[] = [
		{
			name: "host1_son_name",
			label: "اسم الإبن (المتزوج)",
			placeholder: "اكتب اسم الإبن هنا ...",
			type: "text",
			tabId: 1,
			isRequired: true,
		},
		{
			name: "host2_daughter_name",
			label: "اسم الابنة (المتزوجة)",
			placeholder: "اكتب اسم الابنة هنا ...",
			type: "text",
			tabId: 1,
			isRequired: true,
		},
		{
			name: "host1_name",
			label: "اسم الأب (والد المتزوج)",
			placeholder: "اكتب اسم الأب هنا ...",
			type: "text",
			tabId: 1,
			isRequired: true,
		},
		{
			name: "host2_name",
			label: "اسم الأب (والد المتزوجة)",
			placeholder: "اكتب اسم الأب هنا ...",
			type: "text",
			tabId: 1,
			isRequired: true,
		},
		{
			name: "host1_family_name",
			label: "اسم العائلة (والد المتزوج)",
			placeholder: "اكتب اسم العائلة هنا ...",
			type: "text",
			tabId: 1,
			isRequired: true,
		},
		{
			name: "host2_family_name",
			label: "اسم العائلة (والد المتزوجة)",
			placeholder: "اكتب اسم العائلة هنا ...",
			type: "text",
			tabId: 1,
			isRequired: true,
		},

		{
			name: "host1_is_alive",
			label: "حالة الوالد (والد المتزوج)",
			placeholder: "اختر الحالة ...",
			type: "radio",
			tabId: 1,
			isRequired: true,
			selectOptions: [
				{ label: "حي يُرزق", value: "1" },
				{ label: "متوفى", value: "0" },
			],
		},
		{
			name: "host2_is_alive",
			label: "حالة الوالد (والد المتزوجة)",
			placeholder: "اختر الحالة ...",
			type: "radio",
			tabId: 1,
			isRequired: true,
			selectOptions: [
				{ label: "حي يُرزق", value: "1" },
				{ label: "متوفى", value: "0" },
			],
		},
	];

	const fieldsTab2: AppFormField[] = [
		{
			name: "wedding_hall",
			label: "اسم القاعة",
			placeholder: "اكتب اسم القاعة هنا ...",
			type: "text",
			tabId: 2,
			isRequired: true,
		},
		{
			name: "date",
			label: "تاريخ الحفل",
			placeholder: "اختر تاريخ الحفل هنــا ...",
			type: "date",
			tabId: 2,
			isRequired: true,
		},
		{
			name: "city",
			label: "المدينة",
			placeholder: "اختر المدينة هنا ...",
			type: "text",
			tabId: 2,
			isRequired: true,
		},
		{
			name: "location",
			label: "موقع القاعة",
			placeholder: "اكتب موقع القاعة هنا ...",
			type: "text",
			tabId: 2,
			isRequired: true,
		},
		{
			name: "file",
			label: "ارفاق دعوة الزواج !",
			placeholder: "اختر المدينة هنا ...",
			type: "file",
			accept: "image/png, image/jpeg, application/pdf",
			tabId: 2,
			isRequired: true,
		},
	];

	return (
		<AppForm
			fields={[
				...fieldsTab1,
				...fieldsTab2,
				{
					name: "applicant_name",
					label: "اسم مقدم الطلب",
					placeholder: "اكتب اسم مقدم الطلب هنا ...",
					type: "text",
					tabId: 3,
					isRequired: true,
				},
				{
					name: "applicant_phone",
					label: "رقم التواصل",
					placeholder: "اكتب رقم التواصل هنا ...",
					type: "text",
					tabId: 3,
					isRequired: true,
				},
			]}
			tabs={tabs}
			info={info}
			route="/wedding-invitations"
			isFile
		/>
	);
}
