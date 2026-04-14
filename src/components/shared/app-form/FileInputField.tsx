import { Button } from "@/components/ui/button";
import {
	CheckCircle2Icon,
	CloudUploadIcon,
	Eye,
	ImageIcon,
	Trash2,
	X,
} from "lucide-react";
import { Activity, useState } from "react";
import type { AppFormField } from "./AppForm";
import FieldWrapper from "./FieldWrapper";

export default function FileInputField({ field }: { field: AppFormField }) {
	const files = (field.value as File[]) ?? [];
	const [previewIndex, setPreviewIndex] = useState<number | null>(null);

	// Determine possible file types from accept attribute
	const possipleTypes = field.accept
		? `“ ${field.accept
				.split(",")
				.map((f) => f.trim().replace("image/", "").replace("application/", ""))
				.join(" - ")} “`
		: null;

	const handleRemoveFile = (index: number) => {
		const updatedFiles = files.filter((_, i) => i !== index);
		field.handleChange?.(updatedFiles);
	};

	return (
		<FieldWrapper field={field}>
			{/* Upload Label */}
			<label
				htmlFor={field.name}
				className="flex justify-between cursor-pointer items-center ps-4 pe-2 h-9 md:h-12 lg:h-14 rounded-full border"
			>
				<div className="font-medium text-xs">
					<h3>
						<span className="text-destructive">إضغط هنا لتحميل</span> ملفاتك.
					</h3>
					<p className="text-gray text-[10px] mt-1">{possipleTypes}</p>
				</div>
				<div className="bg-wallpaper rounded-full p-1 md:p-2 lg:p-3">
					<CloudUploadIcon className="text-gray stroke-1 size-4" />
				</div>
			</label>

			{/* Preview List */}
			{files.map((file, index) => {
				const [name, type] = file.name.split(".");

				return (
					<div
						key={index}
						className="flex justify-between mt-3 bg-wallpaper items-center ps-4 pe-1 h-9 md:h-12 lg:h-14 rounded-full border"
					>
						<div className="flex items-center gap-2">
							<button
								type="button"
								className="bg-destructive/10 rounded-full p-1 md:p-2 lg:p-3 cursor-pointer"
								onClick={() => handleRemoveFile(index)}
							>
								<Trash2 className="stroke-1 text-destructive size-4" />
							</button>
							<button
								type="button"
								onClick={() => setPreviewIndex(index)}
								className="bg-background rounded-full p-1 md:p-2 lg:p-3 cursor-pointer"
							>
								<Eye className="stroke-1 fill-gray text-background size-5" />
							</button>
						</div>

						<div className="flex items-center gap-3">
							<div className="spacy-y-3">
								<h3 className="font-extrabold text-gray text-xs flex items-center gap-1">
									<CheckCircle2Icon className="size-4 fill-green text-background" />
									<p className="truncate max-w-30">{name}</p>
								</h3>
								<p className="font-semibold text-gray-600 text-xs indent-5">
									{type}
								</p>
							</div>
							<div className="bg-gray rounded-full p-1 md:p-2 lg:p-3">
								<ImageIcon className="stroke-1 rounded-full size-4 fill-white" />
							</div>
						</div>
					</div>
				);
			})}

			{/* Hidden Input */}
			<input
				id={field.name}
				name={field.name}
				type="file"
				required={field.isRequired}
				multiple
				onChange={(e) => {
					const newFiles = Array.from(e.target.files!);
					const updatedFiles = [...files, ...newFiles];
					field.handleChange?.(updatedFiles);
				}}
				className="sr-only"
				accept={field.accept}
			/>

			{/* Preview Modal */}
			<Activity mode={previewIndex !== null ? "visible" : "hidden"}>
				{previewIndex !== null &&
					(() => {
						// Get the file to preview
						const file = files[previewIndex];
						const previewUrl = URL.createObjectURL(file);
						const type = file.name.split(".").pop()?.toLowerCase();
						return (
							<div className="relative">
								<Button
									type="button"
									size="icon"
									onClick={() => setPreviewIndex(null)}
									className="absolute top-3 right-5 bg-gray/80 hover:bg-gray/50 cursor-pointer rounded-full"
								>
									<X />
								</Button>
								{type === "pdf" ? (
									<iframe
										src={previewUrl}
										className="w-full h-100 rounded-xl"
									/>
								) : (
									<img
										src={previewUrl}
										alt="preview"
										className="w-full h-100 rounded-xl"
									/>
								)}
							</div>
						);
					})()}
			</Activity>
		</FieldWrapper>
	);
}
