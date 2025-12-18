import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { useState } from "react";
import type { AppFormField } from "./AppForm";
import FieldWrapper from "./FieldWrapper";

export default function DateField({ field }: { field: AppFormField }) {
	const [open, setOpen] = useState(false);

	return (
		<FieldWrapper field={field}>
			<Popover open={open} onOpenChange={setOpen}>
				<PopoverTrigger asChild>
					<Button
						variant="outline"
						className="w-full bg-wallpaper text-gray md:h-12 lg:h-14 justify-between font-normal"
					>
						{field.value
							? new Date(field.value as string).toLocaleDateString()
							: field.placeholder}
						<CalendarIcon className="text-gray" />
					</Button>
				</PopoverTrigger>

				<PopoverContent className="w-auto overflow-hidden p-0" align="start">
					<Calendar
						mode="single"
						captionLayout="dropdown"
						selected={field.value ? new Date(field.value as string) : undefined}
						onSelect={(d) => {
							field.handleChange?.(
								`${d?.getFullYear()}-${
									(d?.getMonth() ?? 0) + 1
								}-${d?.getDate()}`
							);
							setOpen(false);
						}}
					/>
				</PopoverContent>
			</Popover>
		</FieldWrapper>
	);
}
