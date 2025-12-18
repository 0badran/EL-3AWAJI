import { Input } from "@/components/ui/input";
import type { AppFormField } from "./AppForm";
import FieldWrapper from "./FieldWrapper";

export default function TextInputField({ field }: { field: AppFormField }) {
	return (
		<FieldWrapper field={field}>
			<Input
				id={field.name}
				name={field.name}
				type={field.type}
				placeholder={field.placeholder}
				required={field.isRequired}
				value={field.value as string}
				onChange={(e) => field.handleChange?.(e.target.value)}
			/>
		</FieldWrapper>
	);
}
