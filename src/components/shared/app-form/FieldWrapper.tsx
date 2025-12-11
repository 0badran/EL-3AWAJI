import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import type { AnyFieldApi } from "@tanstack/react-form";
import type { AppFormField } from "./AppForm";

export default function FieldWrapper({
	children,
	className,
	field,
}: {
	field: AnyFieldApi & AppFormField;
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

			{field && field.state.meta.isTouched && !field.state.meta.isValid && (
				<em className="text-destructive text-xs">
					{field.state.meta.errors.join(", ")}
				</em>
			)}

			{field && field.state.meta.isValidating && (
				<span className="text-xs">جاري التحقق من البيانات ...</span>
			)}
		</div>
	);
}
