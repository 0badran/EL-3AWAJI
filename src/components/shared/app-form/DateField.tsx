import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@/components/ui/popover";
import type { AnyFieldApi } from "@tanstack/react-form";
import { CalendarIcon } from "lucide-react";
import { useState } from "react";
import type { AppFormField } from "./AppForm";
import FieldWrapper from "./FieldWrapper";

export default function DateField({
	field,
}: {
	field: AppFormField & AnyFieldApi;
}) {
	const [open, setOpen] = useState(false);

	return (
		<FieldWrapper field={field}>
			<Popover open={open} onOpenChange={setOpen}>
				<PopoverTrigger asChild>
					<Button
						variant="outline"
						className="w-full bg-wallpaper text-gray md:h-12 lg:h-14 justify-between font-normal"
					>
						{field.state.value
							? new Date(field.state.value).toLocaleDateString()
							: field.placeholder}
						<CalendarIcon className="text-gray" />
					</Button>
				</PopoverTrigger>

				<PopoverContent className="w-auto overflow-hidden p-0" align="start">
					<Calendar
						mode="single"
						captionLayout="dropdown"
						selected={
							field.state.value ? new Date(field.state.value) : undefined
						}
						onSelect={(d) => {
							field.handleChange(d?.toISOString() || "");
							setOpen(false);
						}}
					/>
				</PopoverContent>
			</Popover>
		</FieldWrapper>
	);
}
