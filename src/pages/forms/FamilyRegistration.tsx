import AppForm, {
	type AppFormField,
} from "@/components/shared/app-form/AppForm";
import { UsersRoundIcon } from "lucide-react";

export default function FamilyRegistration() {
	const tabs = [
		{ id: 1, name: "بيانات العائلة" },
		{ id: 2, name: "العنوان والسكن" },
		{ id: 3, name: "بيانات مقدم الطلب والتأكيد" },
	];

	const info = {
		title: "تسجيـل الأسـرة.",
		desc: "من خلال هذه الخدمة يمكنكم التسجيل على الموقع خاصة بأفراد الأسرة",
		Icon: UsersRoundIcon,
	};

	const fieldsTab1: AppFormField[] = [
		{
			name: "first_name",
			label: "الاسم الأول",
			placeholder: "أكتب الاسم الأول هنــا ...",
			type: "text",
			tabId: 1,
			isRequired: true,
		},
		{
			name: "title",
			label: "اللقب",
			placeholder: "أكتب اللقب هنــا ... مثال (د, أ, م) ",
			type: "text",
			tabId: 1,
			isRequired: true,
		},
		{
			name: "father_name",
			label: "اسم الأب",
			placeholder: "أكتب اسم الأب هنــا ...",
			type: "text",
			tabId: 1,
			isRequired: true,
		},
		{
			name: "grandfather_name",
			label: "اسم الجد",
			placeholder: "أكتب اسم الجد هنــا ...",
			type: "text",
			tabId: 1,
			isRequired: true,
		},
		{
			name: "great_grandfather_name",
			label: "اسم الأب للجد",
			placeholder: "أكتب اسم الأب للجد هنــا ...",
			type: "text",
			tabId: 1,
			isRequired: true,
		},
	];

	const fieldsTab2: AppFormField[] = [
		{
			name: "region",
			label: "المنطقة",
			placeholder: "اختر المنطقة هنــا ...",
			type: "text",
			tabId: 2,
			isRequired: true,
		},
		{
			name: "city",
			label: "المدينة",
			placeholder: "اختر المدينة هنــا ...",
			type: "text",
			tabId: 2,
			isRequired: true,
		},
		{
			name: "address",
			label: "العنوان",
			placeholder: "أكتب العنوان هنــا ...",
			type: "text",
			tabId: 2,
			isRequired: true,
		},
		{
			name: "area",
			label: "الحي",
			placeholder: "أكتب الحي هنــا ...",
			type: "text",
			tabId: 2,
			isRequired: true,
		},
	];

	const fieldsTab3: AppFormField[] = [
		{
			name: "applicant_name",
			label: "اسم مقدم الطلب",
			placeholder: "أكتب اسم مقدم الطلب هنــا ...",
			type: "text",
			tabId: 3,
			isRequired: true,
		},
		{
			name: "applicant_phone",
			label: "رقم التواصل",
			placeholder: "أكتب رقم التواصل هنــا ...",
			type: "text",
			tabId: 3,
			isRequired: true,
		},
	];

	return (
		<AppForm
			fields={[...fieldsTab1, ...fieldsTab2, ...fieldsTab3]}
			tabs={tabs}
			info={info}
			route="/families"
		/>
	);
}
