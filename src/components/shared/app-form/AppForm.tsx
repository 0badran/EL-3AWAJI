import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import useAppMutation from "@/hooks/use-app-mutation";
import { toastError } from "@/lib/utils";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState, type ElementType } from "react";
import { useNavigate } from "react-router";
import IconWrapper from "../IconWrapper";
import SectionHeader from "../SectionHeader";
import { SuccessDialog } from "../SuccessDialog";
import DateField from "./DateField";
import FileInputField from "./FileInputField";
import RadioField from "./RadioField";
import SelectField from "./SelectField";
import TextareaField from "./TextareaField";
import TextInputField from "./TextInputField";

type AppFormFieldValue = string | File[] | undefined;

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
	value?: AppFormFieldValue;
	isTouched?: boolean;
	handleChange?: (value: AppFormFieldValue) => void;
}

export interface AppFormProps {
	fields: AppFormField[];
	info: { title: string; desc: string; Icon: ElementType };
	tabs: { id: number; name: string }[];
	route: string;
	isFile?: boolean;
	messages?: { title: string; desc: string };
}

export default function AppForm({
	fields,
	tabs,
	info,
	isFile,
	route,
	messages,
}: AppFormProps) {
	const navigate = useNavigate();
	const [isTouched, setIsTouched] = useState(false);
	const { mutate, isLoading } = useAppMutation({
		route,
		isFile,
	});
	const [success, setSuccess] = useState(false);

	// Prepare default values
	const defaultValues = fields.reduce<Record<string, AppFormFieldValue>>(
		(acc, f) => {
			acc[f.name] = f.defaultValue;
			return acc;
		},
		{}
	);

	const [form, setForm] = useState(defaultValues);

	async function handleSubmit() {
		const state = { canSubmit: true, error: "" };
		setIsTouched(true);

		fields.forEach((field) => {
			if (field.isRequired) {
				const value = form[field.name];

				if (
					value === undefined ||
					value === "" ||
					(Array.isArray(value) && value.length === 0)
				) {
					state["canSubmit"] = false;
					state["error"] = `يرجى ملء حقل ${field.label || field.name}`;
					return;
				}
			}
		});

		if (!state.canSubmit) {
			toastError(state.error);
			return;
		}

		// Submit form data
		const { success, data } = await mutate(form);

		if (!success) {
			toastError(data?.errors ?? "حدث خطأ ما، يرجى المحاولة مرة أخرى");
			return;
		}
		setSuccess(true);
	}

	// Component resolver
	const FieldRenderer = (f: AppFormField) => {
		const field: AppFormField = {
			...f,
			value: form[f.name],
			isTouched,
			handleChange: (value: AppFormFieldValue) => {
				setForm((prev) => ({ ...prev, [f.name]: value }));
			},
		};

		switch (field.type) {
			case "textarea":
				return <TextareaField key={field.name} field={field} />;
			case "select":
				return <SelectField key={field.name} field={field} />;
			case "date":
				return <DateField key={field.name} field={field} />;
			case "radio":
				return <RadioField key={field.name} field={field} />;
			case "file":
				return <FileInputField key={field.name} field={field} />;
			default:
				return <TextInputField key={field.name} field={field} />;
		}
	};

	return (
		<>
			<section
				className="min-h-screen bg-wallpaper pt-10"
				data-aos="fade-up"
				data-aos-duration="1000"
			>
				<div className="bg-background rounded-xl relative container pt-5">
					{/* Back Navigation */}
					<button
						className="cursor-pointer absolute top-10 z-50 right-15 group"
						onClick={() => navigate(-1)}
						data-aos="fade-left"
						data-aos-duration="800"
					>
						<ArrowRight className="stroke-1 group-hover:stroke-2 transition-all group-hover:scale-110" />
					</button>

					{/* Header */}
					<div data-aos="fade-up" data-aos-duration="1000" data-aos-delay={200}>
						<IconWrapper color="wallpaper">
							<info.Icon className="size-10 stroke-1" />
						</IconWrapper>
						<SectionHeader title={info.title} desc={info.desc} align="center" />
					</div>

					{/* Form */}
					<form
						onSubmit={(e) => {
							e.preventDefault();
							handleSubmit();
						}}
						className="lg:px-25 py-5"
						data-aos="fade-up"
						data-aos-duration="1000"
						data-aos-delay={400}
					>
						<Tabs dir="rtl" defaultValue={tabs?.[0]?.id.toString()}>
							<TabsList className="bg-transparent w-full gap-1 sm:gap-0">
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
											.map((field) => FieldRenderer(field))}
									</div>
									{/* Submit Button on Last Tab */}
									{index === tabs.length - 1 && (
										<Button
											type="submit"
											disabled={isLoading}
											className="mt-5 w-full cursor-pointer bg-gradient"
										>
											{isLoading ? "جاري الارسال..." : "ارسال"}
											<ArrowLeft className="stroke-1" />
										</Button>
									)}
								</TabsContent>
							))}
						</Tabs>
					</form>
				</div>
			</section>
			<SuccessDialog
				open={success}
				onOpenChange={setSuccess}
				title={messages?.title || "تم إرسال البيانات بنجاح!"}
				desc={
					messages?.desc || "شكراً لتقديم بياناتك، سيتم مراجعتها في أقرب وقت."
				}
			/>
		</>
	);
}
