import { Textarea } from "@/components/ui/textarea";
import FieldWrapper from "./FieldWrapper";
import type { AppFormField } from "./AppForm";

export default function TextareaField({ field }: { field: AppFormField }) {
	return (
		<FieldWrapper field={field}>
			<Textarea
				id={field.name}
				required={field.isRequired}
				value={field.value as string}
				placeholder={field.placeholder}
				className="min-h-30"
				onChange={(e) => field.handleChange?.(e.target.value)}
			/>
		</FieldWrapper>
	);
}
