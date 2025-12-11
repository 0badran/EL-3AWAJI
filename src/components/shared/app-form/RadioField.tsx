import { Checkbox } from "@/components/ui/checkbox";
import type { AnyFieldApi } from "@tanstack/react-form";
import type { AppFormField } from "./AppForm";
import FieldWrapper from "./FieldWrapper";

export default function RadioField({
	field,
}: {
	field: AppFormField & AnyFieldApi;
}) {
	return (
		<FieldWrapper field={field}>
			<div className="flex items-center gap-3">
				{field.selectOptions?.map((option) => (
					<div className="flex items-center gap-2">
						<Checkbox
							className="data-[state=checked]:bg-[#0DD06F]"
							checked={field.state.value === option.value}
							onClick={(e) => {
								field.handleChange(e.currentTarget.value);
							}}
							name={field.name}
							value={option.value}
						/>
						<label className="text-gray">{option.label}</label>
					</div>
				))}
			</div>
		</FieldWrapper>
	);
}
