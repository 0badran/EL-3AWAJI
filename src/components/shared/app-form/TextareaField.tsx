import { Textarea } from "@/components/ui/textarea";
import FieldWrapper from "./FieldWrapper";
import type { AnyFieldApi } from "@tanstack/react-form";
import type { AppFormField } from "./AppForm";

export default function TextareaField({
	field,
}: {
	field: AppFormField & AnyFieldApi;
}) {
	return (
		<FieldWrapper field={field}>
			<Textarea
				id={field.name}
				required={field.isRequired}
				value={field.state.value}
				placeholder={field.placeholder}
				className="min-h-30"
				onBlur={field.handleBlur}
				onChange={(e) => field.handleChange(e.target.value)}
			/>
		</FieldWrapper>
	);
}
