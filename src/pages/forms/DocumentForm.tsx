import AppForm, { type AppFormField } from "@/components/shared/app-form/AppForm";
import { FileText } from "lucide-react";

export default function DocumentForm() {
  const tabs = [
    { id: 1, name: "معلومات أساسية" },
    { id: 2, name: "بيانات مقدم الطلب" },
  ];

  const info = {
    title: "تسجيـل وثائق.",
    desc: "من خالل هذه الخدمة يمكنكم طلب اضافة وثائق خاصة لأحد أفراد العائلة فقط، علما انه لن يتم قبول غير ذلك.",
    Icon: FileText,
  };

  const fieldsTab1: AppFormField[] = [
    {
      name: "applicant_name",
      label: "اسم مقدم الطلب",
      placeholder: "أكتب اسم مقدم الطلب هنــا ...",
      type: "text",
      tabId: 2,
      isRequired: true,
    },
    {
      name: "name",
      label: "اسم الوثيقة",
      placeholder: "أكتب اسم الوثيقة هنــا ...",
      type: "text",
      tabId: 1,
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
    {
      name: "date",
      label: "تاريخ الوثيقة",
      placeholder: "أكتب تاريخ الوثيقة هنــا ...",
      type: "text",
      tabId: 1,
      isRequired: true,
    },
    {
      name: "image",
      label: "ارفاق الوثيقة",
      placeholder: "إضغط هنا لتحميل الوثيقة.",
      type: "file",
      tabId: 1,
      isRequired: true,
      accept: "image/png, image/jpeg",
    },
    {
      name: "description",
      label: "وصف عن الوثيقة",
      placeholder: "أكتب وصف عن الوثيقة هنــا ...",
      type: "textarea",
      tabId: 1,
      isRequired: false,
    },
  ];

  return <AppForm fields={[...fieldsTab1]} tabs={tabs} info={info} />;
}
