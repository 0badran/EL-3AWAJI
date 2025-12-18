import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import type { AppFormField } from "./AppForm";

export default function FieldWrapper({
	children,
	className,
	field,
}: {
	field: AppFormField;
	className?: string;
	children: React.ReactNode;
}) {
	return (
		<div
			className={cn(
				"flex flex-col gap-1",
				(field?.full || field.type === "textarea") && "col-span-full",
				className
			)}
		>
			<Label htmlFor={field.name}>
				{field.label}{" "}
				{field.isRequired ? (
					<span className="text-destructive">*</span>
				) : (
					<span className="text-gray text-xs font-medium">(اختياري)</span>
				)}
			</Label>

			{children}

			{field.isRequired && !field.value && field.isTouched && (
				<em className="text-destructive text-xs">هذا الحقل مطلوب</em>
			)}
		</div>
	);
}
