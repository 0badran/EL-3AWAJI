import fetchHelper from "@/helpers/fetch-helper";
import { objectToFormData } from "@/lib/utils";
import type { ApiResponse } from "@/types";
import { useState } from "react";

interface Props {
	route: string;
	method?: Request["method"];
	body?: BodyInit;
	headers?: Record<string, string>;
	isFile?: boolean;
}

export default function useAppMutation<T>({
	route,
	headers,
	method = "POST",
	isFile = false,
}: Props) {
	const [data, setData] = useState<ApiResponse<T>>();
	const [isLoading, setIsLoading] = useState(false);

	const mutateData = async (data: T) => {
		setIsLoading(true);

		const formData = objectToFormData(data as Record<string, any>);

		try {
			const result = await fetchHelper({
				route,
				body: isFile ? formData : JSON.stringify(data),
				headers,
				method,
				isFile,
			});

			setData(result as ApiResponse<T>);
			return { success: true, data: result as ApiResponse<T> };
		} catch (e) {
			setData(e as ApiResponse<T>);
			return { success: false, data: e as ApiResponse<T> };
		} finally {
			setIsLoading(false);
		}
	};

	return { data, isLoading, mutate: mutateData };
}
