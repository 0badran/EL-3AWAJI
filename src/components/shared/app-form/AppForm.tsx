import type { AnyFieldApi } from "@tanstack/react-form";
import { useForm } from "@tanstack/react-form";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ElementType } from "react";
import { useNavigate } from "react-router";
import TextareaField from "./TextareaField";
import SelectField from "./SelectField";
import DateField from "./DateField";
import TextInputField from "./TextInputField";
import SectionHeader from "../SectionHeader";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import RadioField from "./RadioField";
import IconWrapper from "../IconWrapper";
import FileInputField from "./FileInputField";

export interface AppFormField {
	name: string;
	type:
		| "select"
		| "text"
		| "textarea"
		| "number"
		| "tel"
		| "email"
		| "date"
		| "radio"
		| "file";
	isRequired?: boolean;
	defaultValue?: string;
	label?: string;
	tabId: number;
	full?: boolean;
	placeholder?: string;
	selectOptions?: { label: string; value: string }[];
	accept?: string;
}

export interface AppFormProps {
	fields: AppFormField[];
	info: { title: string; desc: string; Icon: ElementType };
	tabs: { id: number; name: string }[];
}

export default function AppForm({ fields, tabs, info }: AppFormProps) {
	const navigate = useNavigate();

	const form = useForm({
		defaultValues: fields.reduce<Record<string, string | undefined>>(
			(acc, f) => {
				acc[f.name] = f.defaultValue ?? undefined;
				return acc;
			},
			{}
		),
		onSubmit: ({ value }) => console.log(value),
	});

	// Component resolver
	const FieldRenderer = (f: unknown) => {
		const field = f as AnyFieldApi & AppFormField;
		switch (field.type) {
			case "textarea":
				return <TextareaField field={field} />;
			case "select":
				return <SelectField field={field} />;
			case "date":
				return <DateField field={field} />;
			case "radio":
				return <RadioField field={field} />;
			case "file":
				return <FileInputField field={field} />;
			default:
				return <TextInputField field={field} />;
		}
	};

	return (
		<section className="min-h-screen bg-wallpaper pt-10">
			<div className="bg-background rounded-xl relative container pt-5">
				{/* Back Navigation */}
				<button
					className="cursor-pointer absolute top-10 right-15 group"
					onClick={() => navigate(-1)}
				>
					<ArrowRight className="stroke-1 group-hover:stroke-2 transition-all group-hover:scale-110" />
				</button>

				{/* Header */}
				<div>
					<IconWrapper color="wallpaper">
						<info.Icon className="size-10 stroke-1" />
					</IconWrapper>
					<SectionHeader title={info.title} desc={info.desc} align="center" />
				</div>

				{/* Form */}
				<form
					onSubmit={(e) => {
						e.preventDefault();
						form.handleSubmit();
					}}
					className="lg:px-25 py-5"
				>
					<Tabs dir="rtl" defaultValue={tabs?.[0]?.id.toString()}>
						<TabsList className="bg-transparent w-full">
							{tabs?.map((tab) => (
								<TabsTrigger
									key={tab.id}
									value={tab.id.toString()}
									className="text-gray flex-1 font-extrabold pb-2 text-sm border-b 
                             data-[state=active]:text-black data-[state=active]:border-black 
                             transition-all"
								>
									{tab.name}
								</TabsTrigger>
							))}
						</TabsList>

						{tabs.map((tab, index) => (
							<TabsContent key={tab.id} value={tab.id.toString()}>
								<div className="grid gap-5 sm:gap-3 grid-cols-1 sm:grid-cols-2 mt-7">
									{fields
										.filter((f) => f.tabId === tab.id)
										.map((field) => (
											<form.Field
												key={field.name}
												name={field.name}
												validators={{
													onChange: ({ value }) =>
														field.isRequired && !value
															? "هذا الحقل مطلوب"
															: undefined,
												}}
											>
												{(meta) => FieldRenderer({ ...meta, ...field })}
											</form.Field>
										))}
								</div>

								{/* Submit Button on Last Tab */}
								{index === tabs.length - 1 && (
									<form.Subscribe
										selector={(state) => [state.canSubmit, state.isSubmitting]}
									>
										{([canSubmit, isSubmitting]) => (
											<Button
												type="submit"
												disabled={!canSubmit}
												className="mt-5 w-full cursor-pointer bg-gradient"
											>
												{isSubmitting ? "جاري الارسال..." : "ارسال"}
												<ArrowLeft className="stroke-1" />
											</Button>
										)}
									</form.Subscribe>
								)}
							</TabsContent>
						))}
					</Tabs>
				</form>
			</div>
		</section>
	);
}
