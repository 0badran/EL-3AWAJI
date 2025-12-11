import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import type { AnyFieldApi } from "@tanstack/react-form";
import type { AppFormField } from "./AppForm";
import FieldWrapper from "./FieldWrapper";

export default function SelectField({
	field,
}: {
	field: AppFormField & AnyFieldApi;
}) {
	return (
		<FieldWrapper field={field}>
			<Select
				value={field.state.value}
				onValueChange={(v) => field.handleChange(v)}
			>
				<SelectTrigger className="w-full">
					<SelectValue placeholder={field.placeholder} />
				</SelectTrigger>

				<SelectContent className="px-3">
					{field.selectOptions?.map((option) => (
						<SelectItem
							key={option.value}
							value={option.value}
							className={cn(
								"p-3 rounded-full text-gray my-2 bg-wallpaper",
								field.state.value === option.value &&
									"bg-blue/10! text-blue! font-extrabold!"
							)}
						>
							{option.label}
						</SelectItem>
					))}
				</SelectContent>
			</Select>
		</FieldWrapper>
	);
}
