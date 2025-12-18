import type { ApiResponse } from "@/types";

interface Props {
	isFile?: boolean;
	body?: BodyInit;
	headers?: Record<string, string>;
	method?: Request["method"];
	route: string;
}

async function fetchHelper({
	body,
	route,
	headers,
	method = "GET",
	isFile = false,
}: Props) {
	const URI = import.meta.env.VITE_API_URI + route;
	const initHeaders: Record<string, string> = {};

	if (!isFile) {
		initHeaders["Accept"] = "application/json";
		initHeaders["Content-Type"] = "application/json";
	}

	const res = await fetch(URI, {
		method,
		headers: {
			...initHeaders,
			...headers,
		},
		body,
	});

	// Handle file download
	if (isFile && method?.toLocaleUpperCase() === "GET") {
		const blob = await res.blob();
		const url = window.URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = blob.type;
		document.body.appendChild(a);
		a.click();

		a.remove();
		window.URL.revokeObjectURL(url);
		return blob;
	}

	if (!res.ok) {
		const errorData = await res.json();
		throw errorData;
	}
	const data: ApiResponse<unknown> = await res.json();
	return data;
}

export default fetchHelper;
