import { TextSearchIcon } from "lucide-react";
import { Input } from "../ui/input";

export default function SearchInput() {
	return (
		<search className="relative flex items-center gap-2">
			<Input
				type="search"
				alt="بحث بشكل عام في القسم الحالي"
				className="rounded-full text-gray/80 w-full md:min-w-100 indent-10"
				placeholder="بحث ... !"
			/>
			<TextSearchIcon className="text-gray/80 absolute -translate-1/2 top-1/2 right-3" />
		</search>
	);
}
