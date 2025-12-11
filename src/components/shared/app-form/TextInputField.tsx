import { Input } from "@/components/ui/input";
import type { AnyFieldApi } from "@tanstack/react-form";
import type { AppFormField } from "./AppForm";
import FieldWrapper from "./FieldWrapper";

export default function TextInputField({
	field,
}: {
	field: AppFormField & AnyFieldApi;
}) {
	return (
		<FieldWrapper field={field}>
			<Input
				id={field.name}
				name={field.name}
				type={field.type}
				placeholder={field.placeholder}
				required={field.isRequired}
				value={field.state.value}
				onBlur={field.handleBlur}
				onChange={(e) => field.handleChange(e.target.value)}
			/>
		</FieldWrapper>
	);
}
