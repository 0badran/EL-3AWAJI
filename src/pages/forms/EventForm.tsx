import AppForm, {
	type AppFormField,
} from "@/components/shared/app-form/AppForm";
import { PartyPopperIcon } from "lucide-react";

export default function EventForm() {
	const tabs = [
		{ id: 1, name: "معلومات أساسية" },
		{ id: 2, name: "بيانات مقدم الطلب" },
	];

	const info = {
		title: "اضافة فعاليات/مناسبات.",
		desc: "من خالل هذه الخدمة يمكنكم اضافة فعالية أو مناسبة مع رفع الصور وذكر البيانات الخاصة بها.",
		Icon: PartyPopperIcon,
	};

	const fieldsTab1: AppFormField[] = [
		{
			name: "name",
			label: "اسم الفعالية / المناسبة",
			placeholder: "أكتب اسم الفعالية / المناسبة هنــا ...",
			type: "text",
			tabId: 1,
			isRequired: true,
		},
		{
			name: "location",
			label: "موقع الفعالية / المناسبة",
			placeholder: "أكتب موقع الفعالية / المناسبة هنــا ...",
			type: "text",
			tabId: 1,
			isRequired: true,
		},
		{
			name: "date",
			label: "تاريخ الفعالية / المناسبة",
			placeholder: "00 / 00 / 2025",
			type: "date",
			tabId: 1,
			isRequired: true,
		},
		{
			name: "images[]",
			label: "ارفاق الصور 10 صور بحد أقصى",
			placeholder: "إضغط هنا لتحميل الصور.",
			type: "file",
			tabId: 1,
			isRequired: true,
			accept: "image/png, image/jpeg",
		},
		{
			name: "description",
			label: "الوصف",
			placeholder: "أكتب الوصف هنــا ...",
			type: "textarea",
			tabId: 1,
			isRequired: true,
		},
	];

	const fieldsTab2: AppFormField[] = [
		{
			name: "applicant_name",
			label: "اسم مقدم الطلب",
			placeholder: "أكتب اسم مقدم الطلب هنــا ...",
			type: "text",
			tabId: 2,
			isRequired: true,
		},
		{
			name: "applicant_phone",
			label: "رقم التواصل",
			placeholder: "05X XXX XXXX",
			type: "text",
			tabId: 2,
			isRequired: true,
		},
	];

	return (
		<AppForm
			fields={[...fieldsTab1, ...fieldsTab2]}
			tabs={tabs}
			info={info}
			route="/events"
			isFile
		/>
	);
}
