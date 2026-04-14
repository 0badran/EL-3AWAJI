import { TextSearchIcon } from "lucide-react";
import { Input } from "../ui/input";
import { useSearchParams } from "react-router";
import { useDeferredValue, useEffect, useState } from "react";

export default function SearchInput() {
	const [, setSearchParams] = useSearchParams();
	const [q, setQ] = useState("");
	const deferredValue = useDeferredValue(q);

	useEffect(() => {
		setSearchParams((prev) => {
			const params = new URLSearchParams(prev);

			if (!deferredValue) {
				params.delete("q");
			} else {
				params.set("q", deferredValue);
			}

			return params;
		});
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [deferredValue]);

	return (
		<search className="relative flex items-center gap-2">
			<Input
				type="search"
				alt="بحث بشكل عام في القسم الحالي"
				className="rounded-full text-gray/80 w-full md:min-w-100 indent-10"
				placeholder="بحث ... !"
				onChange={(e) => setQ(e.target.value)}
			/>
			<TextSearchIcon className="text-gray/80 absolute -translate-1/2 top-1/2 right-3" />
		</search>
	);
}
